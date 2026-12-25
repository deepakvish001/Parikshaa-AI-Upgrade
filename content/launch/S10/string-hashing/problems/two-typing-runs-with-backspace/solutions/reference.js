const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 2147483647;
const mulmod = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// queries[i] = [l1, r1, l2, r2]. Return one common length for each query.
function commonStarts(keys, queries) {
  const n = keys.length;
  const base = 500 + Math.floor(Math.random() * (P - 1000));
  const pw = [1];
  const screen = [0];
  const height = [0];
  const value = [0];
  const times = [[0]];
  for (let t = 1; t <= n; t++) {
    pw.push(mulmod(pw[t - 1], base));
    const key = keys[t - 1];
    if (key !== "-") screen.push((mulmod(screen[screen.length - 1], base) + key.charCodeAt(0)) % P);
    else if (screen.length > 1) screen.pop();
    const d = screen.length - 1;
    height.push(d);
    value.push(screen[d]);
    if (d === times.length) times.push([]);
    times[d].push(t);
  }
  const low = [height];
  for (let step = 1; 2 * step <= n + 1; step *= 2) {
    const last = low[low.length - 1];
    const next = new Array(last.length - step);
    for (let i = 0; i < next.length; i++) next[i] = Math.min(last[i], last[i + step]);
    low.push(next);
  }
  const floorOf = (l, r) => {
    const k = 31 - Math.clz32(r - l + 2);
    return Math.min(low[k][l - 1], low[k][r - (1 << k) + 1]);
  };
  const state = (d, r) => {
    let lo = 0;
    let hi = times[d].length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (times[d][mid] <= r) lo = mid;
      else hi = mid - 1;
    }
    return value[times[d][lo]];
  };
  return queries.map(([l1, r1, l2, r2]) => {
    const m1 = floorOf(l1, r1);
    const m2 = floorOf(l2, r2);
    const base1 = state(m1, r1);
    const base2 = state(m2, r2);
    let lo = 0;
    let hi = Math.min(height[r1] - m1, height[r2] - m2);
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      const a = (state(m1 + mid, r1) + P - mulmod(base1, pw[mid])) % P;
      const b = (state(m2 + mid, r2) + P - mulmod(base2, pw[mid])) % P;
      if (a === b) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  });
}

const q = Number(data[1]);
const queries = [];
for (let k = 0; k < q; k++) queries.push([0, 1, 2, 3].map((j) => Number(data[3 + 4 * k + j])));
console.log(commonStarts(data[2], queries).join("\n"));
