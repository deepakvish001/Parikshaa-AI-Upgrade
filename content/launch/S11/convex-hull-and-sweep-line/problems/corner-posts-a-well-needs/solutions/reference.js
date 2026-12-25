const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function criticalCorners(xs, ys, wx, wy) {
  const n = xs.length;
  return wx.map((px, w) => {
    const py = wy[w];
    const turn = (i, j) => (xs[j] - xs[i]) * (py - ys[i]) - (ys[j] - ys[i]) * (px - xs[i]);
    if (turn(0, 1) < 0 || turn(0, n - 1) > 0) return -1;
    let lo = 1;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (turn(0, mid) >= 0) lo = mid;
      else hi = mid;
    }
    if (turn(lo, lo + 1) < 0) return -1;
    let needed = 0;
    for (const i of new Set([lo, (lo + 1) % n, n - 1, 0, 1])) {
      if (turn((i + n - 1) % n, (i + 1) % n) < 0) needed++;
    }
    return needed;
  });
}

const n = data[0];
const xs = [];
const ys = [];
const wx = [];
const wy = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
for (let i = 2 + 2 * n; i < data.length; i += 2) {
  wx.push(data[i]);
  wy.push(data[i + 1]);
}
console.log(criticalCorners(xs, ys, wx, wy).join("\n"));
