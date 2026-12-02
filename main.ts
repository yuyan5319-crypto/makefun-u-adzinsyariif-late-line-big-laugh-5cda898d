import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My one-line excuse for being late to work (invented for this entry).
const LINE =
  "Traffic was fine \u2014 I just spent forty minutes in the car park rehearsing how to say \u2018traffic was terrible\u2019.";

// Gate (matches the competition's sealed scorer): the entry must be
// 1-140 characters of UTF-8 text and not only white space.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry must be 1-140 non-blank characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry (${LINE.length} chars): ${LINE}`);
