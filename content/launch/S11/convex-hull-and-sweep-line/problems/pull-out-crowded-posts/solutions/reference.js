const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function widestGap(xs, ys, k) {
  const order = xs.map((x, i) => [x, ys[i], i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const removed = new Uint8Array(xs.length);
  let best = Infinity;
  let first = -1;
  let second = -1;
  const closestIn = (p, lo, hi, tmp) => {
    if (hi - lo < 2) return;
    const mid = (lo + hi) >> 1;
    const line = p[mid][0];
    closestIn(p, lo, mid, tmp);
    closestIn(p, mid, hi, tmp);
    let a = lo;
    let b = mid;
    for (let t = lo; t < hi; t++) tmp[t] = b >= hi || (a < mid && p[a][1] <= p[b][1]) ? p[a++] : p[b++];
    for (let t = lo; t < hi; t++) p[t] = tmp[t];
    let m = lo;
    for (let i = lo; i < hi; i++) {
      const dx = p[i][0] - line;
      if (dx * dx >= best) continue;
      for (let j = m - 1; j >= lo; j--) {
        const ex = p[i][0] - tmp[j][0];
        const ey = p[i][1] - tmp[j][1];
        if (ey * ey >= best) break;
        if (ex * ex + ey * ey < best) {
          best = ex * ex + ey * ey;
          first = p[i][2];
          second = tmp[j][2];
        }
      }
      tmp[m++] = p[i];
    }
  };
  const solve = (left) => {
    const alive = order.filter((q) => !removed[q[2]]);
    best = Infinity;
    closestIn(alive, 0, alive.length, new Array(alive.length));
    let result = best;
    if (left > 0) {
      for (const post of [first, second]) {
        removed[post] = 1;
        result = Math.max(result, solve(left - 1));
        removed[post] = 0;
      }
    }
    return result;
  };
  return solve(k);
}

const n = data[0];
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
console.log(String(widestGap(xs, ys, data[1])));
