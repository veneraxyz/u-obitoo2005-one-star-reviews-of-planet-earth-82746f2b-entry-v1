import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const REVIEW =
  "One star. Left the beach three weeks ago, and the sand in my bed still hasn't checked out.";

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
