const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const pts = [];
for (let p = 0; p < n; p++) pts.push([data[1 + 2 * p], data[2 + 2 * p]]);
// x * (10^9 + 1) + y would pass 2^53 and lose precision in a Number, so the set is
// 2 levels instead: x -> the set of y values of the pegs on that vertical line.
const have = new Map();
for (const [x, y] of pts) {
  if (!have.has(x)) have.set(x, new Set());
  have.get(x).add(y);
}
pts.sort((u, v) => (u[0] !== v[0] ? u[0] - v[0] : u[1] - v[1]));
let ans = 0;
for (let p = 0; p < n; p++) {
  const [x1, y1] = pts[p];
  const col1 = have.get(x1);
  for (let q = p + 1; q < n; q++) {
    const [x2, y2] = pts[q];
    if (x2 > x1 && y2 > y1 && col1.has(y2) && have.get(x2).has(y1)) ans++;
  }
}
process.stdout.write(ans + "\n");
