// The worst sentence in a code review: one line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You changed 47 files to fix the bug and the bug is in the one file you didn't touch.";

// Gate: the entry must be one non-blank line of 1–280 characters.
if (!LINE || LINE.length > 280 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line fails the 1–280 character single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
