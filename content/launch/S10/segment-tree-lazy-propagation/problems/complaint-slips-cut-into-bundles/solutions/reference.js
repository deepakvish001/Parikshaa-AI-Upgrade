const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// meter[0..n-1] are the slips in order. Return the largest total.
function bestScore(n, limit, fee, meter) {
  const best = new Float64Array(4 * n).fill(-Infinity);
  const add = new Float64Array(4 * n);
  function shift(node, x) {
    best[node] += x;
    add[node] += x;
  }
  function change(node, lo, hi, l, r, x, put) {
    if (l <= lo && hi <= r) {
      if (put) best[node] = x;
      else shift(node, x);
      return;
    }
    const mid = (lo + hi) >> 1;
    if (add[node]) {
      shift(2 * node, add[node]);
      shift(2 * node + 1, add[node]);
      add[node] = 0;
    }
    if (l <= mid) change(2 * node, lo, mid, l, r, x, put);
    if (r > mid) change(2 * node + 1, mid + 1, hi, l, r, x, put);
    best[node] = Math.max(best[2 * node], best[2 * node + 1]);
  }
  function top(node, lo, hi, l, r) {
    if (l <= lo && hi <= r) return best[node];
    const mid = (lo + hi) >> 1;
    let res = -Infinity;
    if (l <= mid) res = top(2 * node, lo, mid, l, r);
    if (r > mid) res = Math.max(res, top(2 * node + 1, mid + 1, hi, l, r));
    return res + add[node];
  }
  const last = new Int32Array(n + 1), before = new Int32Array(n + 1);
  const dp = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    const m = meter[i - 1], near = last[m], far = before[m];
    change(1, 0, n - 1, i - 1, i - 1, dp[i - 1], true);
    change(1, 0, n - 1, near, i - 1, 1, false);
    if (near) change(1, 0, n - 1, far, near - 1, -1, false);
    dp[i] = top(1, 0, n - 1, Math.max(0, i - limit), i - 1) - fee;
    before[m] = near;
    last[m] = i;
  }
  return dp[n];
}

console.log(String(bestScore(data[0], data[1], data[2], data.slice(3))));
