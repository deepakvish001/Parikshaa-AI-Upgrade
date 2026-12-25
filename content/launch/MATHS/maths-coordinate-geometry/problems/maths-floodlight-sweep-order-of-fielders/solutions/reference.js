const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Products pass 2^53, so use BigInt.
function sweepOrder(ox, oy, sx, sy, x, y) {
  const bx = BigInt(sx);
  const by = BigInt(sy);
  const v = x.map((px, i) => {
    const dx = BigInt(px - ox);
    const dy = BigInt(y[i] - oy);
    const turn = dx * by - dy * bx;
    const half = turn > 0n || (turn === 0n && bx * dx + by * dy > 0n) ? 0 : 1;
    return { half, dx, dy, far: dx * dx + dy * dy, id: i + 1 };
  });
  v.sort((a, b) => {
    if (a.half !== b.half) return a.half - b.half;
    const cross = a.dx * b.dy - a.dy * b.dx;
    if (cross !== 0n) return cross < 0n ? -1 : 1;
    if (a.far !== b.far) return a.far < b.far ? -1 : 1;
    return a.id - b.id;
  });
  return v.map((p) => p.id);
}

const [n, ox, oy, sx, sy] = data;
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[5 + 2 * i]);
  y.push(data[6 + 2 * i]);
}
console.log(sweepOrder(ox, oy, sx, sy, x, y).join(" "));
