// Distances are at most 4 * 10^9, far below 2^53, so plain numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [hx, hy, n] = data;
const pts = [];
for (let i = 0; i < n; i++) {
  const x = data[3 + 2 * i];
  const y = data[4 + 2 * i];
  pts.push({ x, y, d: Math.abs(x - hx) + Math.abs(y - hy) });
}
// The comparator returns a negative number when a comes first: by d, then x, then y.
pts.sort((a, b) => a.d - b.d || a.x - b.x || a.y - b.y);
process.stdout.write(pts.map((p) => `${p.x} ${p.y}`).join("\n") + "\n");
