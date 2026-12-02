const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), r = Number(data[1]), k = Number(data[2]);
const lo = r + 100, hi = r + 200; // the practice band, both ends included
const picks = [];
for (let j = 0; j < n; j++) {
  const pid = Number(data[3 + 3 * j]), rating = Number(data[4 + 3 * j]), solved = Number(data[5 + 3 * j]);
  if (solved === 0 && lo <= rating && rating <= hi) picks.push([rating, pid]);
}
// Sort all candidates by (rating, id) first; only then take the first k.
picks.sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));
const out = picks.slice(0, k).map((p) => p[1] + " " + p[0]);
if (out.length === 0) out.push("none");
process.stdout.write(out.join("\n") + "\n");
