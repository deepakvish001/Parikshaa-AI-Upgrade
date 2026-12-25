const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v, r, w: claim value, rack and marks of each file, in register order.
function bestTrail(v, r, w, c) {
  // Every total and every total ± c·rack stays below 2^53, so plain numbers are exact.
  const n = v.length;
  const racks = [...new Set(r)].sort((a, b) => a - b);
  const place = new Map(racks.map((x, i) => [x, i + 1]));
  const k = racks.length + 1;
  const pos = r.map((x) => place.get(x));
  const total = w.slice();
  const low = new Array(k).fill(-Infinity);
  const high = new Array(k).fill(-Infinity);
  const byClaim = (lo, hi) => {
    const order = [];
    for (let i = lo; i < hi; i++) order.push(i);
    return order.sort((a, b) => v[a] - v[b]);
  };
  const solve = (lo, hi) => {
    if (hi - lo === 1) return;
    const mid = (lo + hi) >> 1;
    solve(lo, mid);
    const left = byClaim(lo, mid);
    let p = 0;
    for (const i of byClaim(mid, hi)) {
      for (; p < left.length && v[left[p]] <= v[i]; p++) {
        const j = left[p];
        const up = total[j] + c * r[j];
        const down = total[j] - c * r[j];
        for (let x = pos[j]; x < k; x += x & -x) if (up > low[x]) low[x] = up;
        for (let x = k - pos[j]; x < k; x += x & -x) if (down > high[x]) high[x] = down;
      }
      let a = -Infinity;
      let b = -Infinity;
      for (let x = pos[i]; x > 0; x &= x - 1) if (low[x] > a) a = low[x];
      for (let x = k - pos[i]; x > 0; x &= x - 1) if (high[x] > b) b = high[x];
      total[i] = Math.max(total[i], w[i] + Math.max(a - c * r[i], b + c * r[i]));
    }
    for (let q = 0; q < p; q++) {
      for (let x = pos[left[q]]; x < k; x += x & -x) low[x] = -Infinity;
      for (let x = k - pos[left[q]]; x < k; x += x & -x) high[x] = -Infinity;
    }
    solve(mid, hi);
  };
  solve(0, n);
  return total.reduce((a, b) => Math.max(a, b), 0);
}

const n = data[0];
const c = data[1];
const v = [];
const r = [];
const w = [];
for (let i = 0; i < n; i++) {
  v.push(data[2 + 3 * i]);
  r.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(String(bestTrail(v, r, w, c)));
