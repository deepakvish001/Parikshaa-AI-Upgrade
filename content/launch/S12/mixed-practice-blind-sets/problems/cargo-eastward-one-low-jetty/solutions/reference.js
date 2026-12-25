const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Lines {
  constructor() {
    this.points = [];
  }
  build() {
    this.slope = new Float64Array(4 * this.points.length + 2);
    this.base = new Float64Array(4 * this.points.length + 2).fill(Infinity);
  }
  add(s, b) {
    const { points, slope, base } = this;
    let node = 1, left = 0, right = points.length - 1;
    while (true) {
      if (base[node] === Infinity) { slope[node] = s; base[node] = b; return; }
      const mid = (left + right) >> 1;
      if (s * points[mid] + b < slope[node] * points[mid] + base[node]) {
        let t = s; s = slope[node]; slope[node] = t;
        t = b; b = base[node]; base[node] = t;
      }
      if (left === right) return;
      if (s * points[left] + b < slope[node] * points[left] + base[node]) { node = 2 * node; right = mid; }
      else { node = 2 * node + 1; left = mid + 1; }
    }
  }
  lowest(x) {
    const { points, slope, base } = this;
    let where = 0, high = points.length;
    while (where < high) {
      const mid = (where + high) >> 1;
      if (points[mid] < x) where = mid + 1;
      else high = mid;
    }
    let node = 1, left = 0, right = points.length - 1, best = Infinity;
    while (base[node] !== Infinity) {
      best = Math.min(best, slope[node] * x + base[node]);
      if (left === right) break;
      const mid = (left + right) >> 1;
      if (where <= mid) { node = 2 * node; right = mid; }
      else { node = 2 * node + 1; left = mid + 1; }
    }
    return best;
  }
}

// all arrays are 0-indexed, island 1 first. Return the smallest total cost.
function cheapestCargo(n, x, h, r, f) {
  const heights = [...new Set(h)].sort((a, b) => a - b);
  const m = heights.length;
  const where = new Map(heights.map((v, i) => [v, i + 1]));
  const rank = h.map((v) => where.get(v));
  const cleanTree = Array.from({ length: m + 1 }, () => new Lines());
  const usedTree = Array.from({ length: m + 1 }, () => new Lines());
  const anywhere = new Lines();
  for (let i = 1; i < n; i++) {
    for (let at = rank[i]; at > 0; at &= at - 1) {
      cleanTree[at].points.push(x[i]);
      usedTree[at].points.push(x[i]);
    }
    anywhere.points.push(x[i]);
  }
  for (let at = 1; at <= m; at++) { cleanTree[at].build(); usedTree[at].build(); }
  anywhere.build();
  let clean = 0, used = Infinity;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      clean = used = Infinity;
      for (let at = rank[i]; at > 0; at &= at - 1) {
        clean = Math.min(clean, cleanTree[at].lowest(x[i]));
        used = Math.min(used, usedTree[at].lowest(x[i]));
      }
      used = Math.min(used, anywhere.lowest(x[i])) + f[i];
      clean += f[i];
    }
    if (i === n - 1) break;
    for (let at = rank[i]; at <= m; at += at & -at) {
      if (cleanTree[at].points.length === 0) continue;
      if (clean < Infinity) cleanTree[at].add(r[i], clean - r[i] * x[i]);
      if (used < Infinity) usedTree[at].add(r[i], used - r[i] * x[i]);
    }
    if (clean < Infinity) anywhere.add(r[i], clean - r[i] * x[i]);
  }
  return Math.min(clean, used);
}

const n = data[0];
const rows = [0, 1, 2, 3].map((k) => data.slice(1 + k * n, 1 + (k + 1) * n));
console.log(String(cheapestCargo(n, ...rows)));
