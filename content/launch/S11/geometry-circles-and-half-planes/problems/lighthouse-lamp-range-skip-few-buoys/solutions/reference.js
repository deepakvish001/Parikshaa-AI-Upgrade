const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Smallest circle of points already in random order: radius squared and rim indexes.
function circleOf(p) {
  let cx = p[0][0], cy = p[0][1], r2 = 0, rim = [0];
  const has = (q) => (q[0] - cx) * (q[0] - cx) + (q[1] - cy) * (q[1] - cy) <= r2 * 1.0000000001 + 1e-7;
  for (let i = 1; i < p.length; i++) {
    if (has(p[i])) continue;
    cx = p[i][0]; cy = p[i][1]; r2 = 0; rim = [i];
    for (let j = 0; j < i; j++) {
      if (has(p[j])) continue;
      const bx = p[j][0] - p[i][0], by = p[j][1] - p[i][1], b2 = bx * bx + by * by;
      cx = p[i][0] + bx / 2; cy = p[i][1] + by / 2; r2 = b2 / 4; rim = [i, j];
      for (let t = 0; t < j; t++) {
        if (has(p[t])) continue;
        const dx = p[t][0] - p[i][0], dy = p[t][1] - p[i][1], c2 = dx * dx + dy * dy;
        const d = 2 * (bx * dy - by * dx);
        if (d === 0) continue;
        const ux = (dy * b2 - by * c2) / d, uy = (bx * c2 - dx * b2) / d;
        cx = p[i][0] + ux; cy = p[i][1] + uy; r2 = ux * ux + uy * uy; rim = [i, j, t];
      }
    }
  }
  return [r2, rim];
}

// k buoys may stay dark; buoys[i] = [x, y]. Return the smallest range.
function smallestRange(k, buoys) {
  const pts = buoys.slice();
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = pts[i];
    pts[i] = pts[j];
    pts[j] = t;
  }
  let best = Infinity;
  const search = (p, left) => {
    const [r2, rim] = circleOf(p);
    best = Math.min(best, r2);
    if (left === 0) return;
    const front = p.slice();
    rim.sort((a, b) => a - b);
    rim.forEach((t, s) => {
      const q = front[s];
      front[s] = front[t];
      front[t] = q;
    });
    for (let s = 0; s < rim.length; s++) {
      const rest = front.slice();
      rest.splice(s, 1);
      search(rest, left - 1);
    }
  };
  search(pts, k);
  return Math.sqrt(best);
}

const [n, k] = data;
const buoys = [];
for (let i = 0; i < n; i++) buoys.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(smallestRange(k, buoys).toFixed(9));
