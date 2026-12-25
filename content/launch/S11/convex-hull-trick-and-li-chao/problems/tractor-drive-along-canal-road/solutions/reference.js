const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function hireCosts(n, q, x, fee, rate, p, h) {
  const best = new Array(q).fill(Infinity);
  for (const side of [1, -1]) {
    const points = [...new Set(h.map((v, j) => v + side * p[j]))].sort((a, b) => a - b);
    const size = points.length;
    const where = new Map(points.map((t, i) => [t, i]));
    const slope = new Array(4 * size).fill(0);
    const base = new Array(4 * size).fill(Infinity);
    const tractors = [...Array(n).keys()].sort((a, b) => side * (x[a] - x[b]));
    const farmers = [...Array(q).keys()].sort((a, b) => side * (p[a] - p[b]));
    let k = 0;
    for (const j of farmers) {
      while (k < n && side * x[tractors[k]] <= side * p[j]) {
        const i = tractors[k++];
        let m = rate[i];
        let b = fee[i] - rate[i] * side * x[i];
        let node = 1, lo = 0, hi = size - 1;
        while (true) {
          const mid = (lo + hi) >> 1;
          if (m * points[mid] + b < slope[node] * points[mid] + base[node]) {
            [m, slope[node]] = [slope[node], m];
            [b, base[node]] = [base[node], b];
          }
          if (lo === hi) break;
          if (m * points[lo] + b < slope[node] * points[lo] + base[node]) {
            node = 2 * node;
            hi = mid;
          } else {
            node = 2 * node + 1;
            lo = mid + 1;
          }
        }
      }
      const t = h[j] + side * p[j];
      const at = where.get(t);
      let node = 1, lo = 0, hi = size - 1;
      let value = Infinity;
      while (true) {
        value = Math.min(value, slope[node] * t + base[node]);
        if (lo === hi) break;
        const mid = (lo + hi) >> 1;
        if (at <= mid) {
          node = 2 * node;
          hi = mid;
        } else {
          node = 2 * node + 1;
          lo = mid + 1;
        }
      }
      best[j] = Math.min(best[j], value);
    }
  }
  return best;
}

const n = data[0], q = data[1];
const x = [], fee = [], rate = [], p = [], h = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 3 * i]);
  fee.push(data[3 + 3 * i]);
  rate.push(data[4 + 3 * i]);
}
for (let j = 0; j < q; j++) {
  p.push(data[2 + 3 * n + 2 * j]);
  h.push(data[3 + 3 * n + 2 * j]);
}
console.log(hireCosts(n, q, x, fee, rate, p, h).join(" "));
