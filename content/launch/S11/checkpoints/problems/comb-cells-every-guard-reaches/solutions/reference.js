const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs (p, q) with p, q >= 0 and p + q <= m, exact with BigInt
function triangle(m) {
  return m < 0n ? 0n : ((m + 1n) * (m + 2n)) / 2n;
}

function cellsForAll(n, x, y, r) {
  let lx = -1e10, ly = -1e10, ls = -1e10, hx = 1e10, hy = 1e10, hs = 1e10;
  for (let i = 0; i < n; i++) {
    lx = Math.max(lx, x[i] - r[i]);
    hx = Math.min(hx, x[i] + r[i]);
    ly = Math.max(ly, y[i] - r[i]);
    hy = Math.min(hy, y[i] + r[i]);
    ls = Math.max(ls, x[i] + y[i] - r[i]);
    hs = Math.min(hs, x[i] + y[i] + r[i]);
  }
  if (lx > hx || ly > hy || ls > hs) return 0;
  const w = BigInt(hx - lx + 1);
  const h = BigInt(hy - ly + 1);
  const upto = (s) => {
    const m = BigInt(s - lx - ly);
    return triangle(m) - triangle(m - w) - triangle(m - h) + triangle(m - w - h);
  };
  return upto(hs) - upto(ls - 1);
}

const n = data[0];
const x = [];
const y = [];
const r = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 3 * i]);
  y.push(data[2 + 3 * i]);
  r.push(data[3 + 3 * i]);
}
console.log(String(cellsForAll(n, x, y, r)));
