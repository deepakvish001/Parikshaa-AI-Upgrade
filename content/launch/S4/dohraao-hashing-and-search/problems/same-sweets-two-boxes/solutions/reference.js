const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// 1 map for both boxes: +1 for every sweet in A, -1 for every sweet in B.
const diff = new Map();
for (let i = 0; i < n; i++) {
  const x = Number(data[2 + i]);
  diff.set(x, (diff.get(x) || 0) + 1);
}
for (let j = 0; j < m; j++) {
  const y = Number(data[2 + n + j]);
  diff.set(y, (diff.get(y) || 0) - 1);
}
// The map has no useful order, so look at every code and keep the smallest one that is off.
let worst = -1;
for (const [v, d] of diff) {
  if (d !== 0 && (worst === -1 || v < worst)) worst = v;
}
process.stdout.write((worst === -1 ? "YES" : "NO " + worst) + "\n");
