const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, s, t, w: level, authority, length and own value of each judgment, in date order.
function strongestLine(a, s, t, w) {
  // Every total stays below 2^53, so plain numbers are exact.
  const n = a.length;
  const total = w.slice();
  const byLevel = (lo, hi) => {
    const order = new Array(hi - lo);
    for (let i = lo; i < hi; i++) order[i - lo] = i;
    return order.sort((i, j) => a[i] - a[j]);
  };
  const solve = (lo, hi) => {
    if (hi - lo === 1) return;
    const mid = (lo + hi) >> 1;
    solve(lo, mid);
    const left = byLevel(lo, mid);
    const points = Int32Array.from(t.slice(mid, hi)).sort();
    let size = 1;
    while (size < points.length) size *= 2;
    const slope = new Float64Array(2 * size);
    const height = new Float64Array(2 * size).fill(-Infinity);
    const xAt = (i) => points[i < points.length ? i : points.length - 1];
    let p = 0;
    for (const i of byLevel(mid, hi)) {
      for (; p < left.length && a[left[p]] <= a[i]; p++) {
        let m = s[left[p]];
        let c = total[left[p]];
        for (let node = 1, begin = 0, half = size >> 1; ; half >>= 1) {
          const at = xAt(begin + half);
          if (m * at + c > slope[node] * at + height[node]) {
            const keepM = slope[node];
            const keepC = height[node];
            slope[node] = m;
            height[node] = c;
            m = keepM;
            c = keepC;
          }
          if (!half) break;
          if (m > slope[node]) {
            node = 2 * node + 1;
            begin += half;
          } else node = 2 * node;
        }
      }
      let lowest = 0;
      let highest = points.length - 1;
      while (lowest < highest) {
        const half = (lowest + highest) >> 1;
        if (points[half] < t[i]) lowest = half + 1;
        else highest = half;
      }
      let gain = 0;
      for (let node = size + lowest; node > 0; node >>= 1) gain = Math.max(gain, slope[node] * t[i] + height[node]);
      total[i] = Math.max(total[i], w[i] + gain);
    }
    solve(mid, hi);
  };
  solve(0, n);
  return total.reduce((x, y) => Math.max(x, y));
}

const n = data[0];
const a = [];
const s = [];
const t = [];
const w = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 4 * i]);
  s.push(data[2 + 4 * i]);
  t.push(data[3 + 4 * i]);
  w.push(data[4 + 4 * i]);
}
console.log(String(strongestLine(a, s, t, w)));
