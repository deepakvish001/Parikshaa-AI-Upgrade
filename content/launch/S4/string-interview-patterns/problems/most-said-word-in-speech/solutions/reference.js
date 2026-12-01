const lines = require("fs").readFileSync(0, "utf8").split("\n");
const m = parseInt(lines[0], 10);
const count = new Map();
for (let k = 1; k <= m; k++) {
  // words are maximal runs of letters, counted without case
  const found = (lines[k] || "").toLowerCase().match(/[a-z]+/g);
  if (!found) continue;
  for (const w of found) count.set(w, (count.get(w) || 0) + 1);
}
let best = "", bestCount = 0;
for (const [w, c] of count) {
  if (c > bestCount || (c === bestCount && w < best)) {
    best = w;
    bestCount = c;
  }
}
process.stdout.write(`${best} ${bestCount}\n${count.size}\n`);
