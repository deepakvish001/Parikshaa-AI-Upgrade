const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const turnOf = (ax, ay, bx, by, cx, cy) => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));

// the first two sides that meet where they should not, or null
function badPair(x, y) {
  const n = x.length;
  for (let i = 0; i < n; i++) {
    const i1 = (i + 1) % n, i2 = (i + 2) % n;
    const ax = x[i], ay = y[i], bx = x[i1], by = y[i1];
    if (turnOf(ax, ay, bx, by, x[i2], y[i2]) === 0 && (ax - bx) * (x[i2] - bx) + (ay - by) * (y[i2] - by) > 0) return [i, i1];
    for (let j = i + 2; j < n - (i === 0 ? 1 : 0); j++) {
      const j1 = (j + 1) % n;
      const px = x[j], py = y[j], qx = x[j1], qy = y[j1];
      if (Math.min(px, qx) > Math.max(ax, bx) || Math.max(px, qx) < Math.min(ax, bx)) continue;
      if (Math.min(py, qy) > Math.max(ay, by) || Math.max(py, qy) < Math.min(ay, by)) continue;
      if (turnOf(ax, ay, bx, by, px, py) * turnOf(ax, ay, bx, by, qx, qy) > 0) continue;
      if (turnOf(px, py, qx, qy, ax, ay) * turnOf(px, py, qx, qy, bx, by) > 0) continue;
      return [i, j];
    }
  }
  return null;
}

// Corner i of the list is (x[i], y[i]). Return 0, k or -1.
function swappedPair(x, y) {
  const n = x.length;
  const found = badPair(x, y);
  if (found === null) return 0;
  const near = new Set();
  for (const side of found) for (let step = -1; step <= 1; step++) near.add((side + step + n) % n);
  for (const k of [...near].sort((a, b) => a - b)) {
    const other = (k + 1) % n;
    const a = x.slice(), b = y.slice();
    [a[k], a[other]] = [a[other], a[k]];
    [b[k], b[other]] = [b[other], b[k]];
    if (badPair(a, b) === null) return k + 1;
  }
  return -1;
}

const x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(swappedPair(x, y));
