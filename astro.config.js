import MillionLint from "@million/lint";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import indexNow from "astro-indexnow";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import { custom_pages } from "./data/data.json";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://wiktrek.xyz",
  output: "static",

  integrations: [
    mdx(),
    react(),
    ...(process.env.VERCEL_ENV === "production"
      ? [
          indexNow({
            key: "1dc1ceabaa85f4ece490bb23a8a1f2be",
            buildOutputDir: "dist/client",
            cacheDir: "node_modules/.cache",
          }),
        ]
      : []),
    sitemap({
      customPages: custom_pages,
    }),
  ],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },

  experimental: {
    clientPrerender: true,
  },

  adapter: vercel({
    includeFiles: ["./data/data.json"],
  }),

  plugins: [MillionLint.vite()],

  vite: {
    plugins: [tailwindcss()],
  },
});
