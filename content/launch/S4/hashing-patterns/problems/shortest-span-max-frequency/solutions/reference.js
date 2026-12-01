const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// For every code: its count, its first position and its last position (0-based).
// A Map keeps insertion order, so its keys come in order of their first position.
const cnt = new Map(), first = new Map(), last = new Map();
for (let i = 0; i < n; i++) {
  const x = Number(data[1 + i]);
  if (!first.has(x)) first.set(x, i);
  last.set(x, i);
  cnt.set(x, (cnt.get(x) || 0) + 1);
}
let top = 0;
for (const c of cnt.values()) if (c > top) top = c;
let bestLen = n + 1, bestStart = 0;
for (const [x, f] of first) {
  if (cnt.get(x) === top) {
    const length = last.get(x) - f + 1;
    if (length < bestLen) { // strictly shorter: on a tie the earlier start stays
      bestLen = length;
      bestStart = f + 1;
    }
  }
}
process.stdout.write(bestLen + " " + bestStart + "\n");
