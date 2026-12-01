// Scores are at most 10^6, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = data[1];
const kept = [];
for (let i = 0; i < n; i++) {
  const x = data[2 + i];
  if (x < t) continue;
  if (kept.length > 0 && kept[kept.length - 1] === x) continue;
  kept.push(x);
}
process.stdout.write(kept.length + "\n" + (kept.length ? kept.join(" ") : "NONE") + "\n");
