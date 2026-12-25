const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestScore(flight, K, F) {
  const n = flight.length;
  let size = 1;
  while (size < n + 1) size *= 2;
  const top = new Float64Array(2 * size).fill(-1e18);
  const lazy = new Float64Array(2 * size);
  const add = (node, lo, hi, l, r, v) => {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
      top[node] += v;
      lazy[node] += v;
      return;
    }
    const mid = (lo + hi) >> 1;
    add(2 * node, lo, mid, l, r, v);
    add(2 * node + 1, mid + 1, hi, l, r, v);
    top[node] = Math.max(top[2 * node], top[2 * node + 1]) + lazy[node];
  };
  const put = (at, value) => {
    let node = size + at;
    for (let up = node >> 1; up > 0; up >>= 1) value -= lazy[up];
    top[node] = value;
    for (node >>= 1; node > 0; node >>= 1) top[node] = Math.max(top[2 * node], top[2 * node + 1]) + lazy[node];
  };
  const largest = (node, lo, hi, l, r) => {
    if (r < lo || hi < l) return -Infinity;
    if (l <= lo && hi <= r) return top[node];
    const mid = (lo + hi) >> 1;
    return Math.max(largest(2 * node, lo, mid, l, r), largest(2 * node + 1, mid + 1, hi, l, r)) + lazy[node];
  };
  const last = new Int32Array(n + 1);
  const before = new Int32Array(n + 1);
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    const c = flight[i - 1];
    put(i - 1, dp[i - 1]);
    const p = last[c];
    const pp = before[c];
    add(1, 0, size - 1, p, i - 1, 1);
    if (p) add(1, 0, size - 1, pp, p - 1, -1);
    before[c] = p;
    last[c] = i;
    dp[i] = largest(1, 0, size - 1, Math.max(0, i - K), i - 1) - F;
  }
  return dp[n];
}

const [n, K, F] = data;
console.log(String(bestScore(data.slice(3, 3 + n), K, F)));
