const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Quarry i sells nothing, or lo[i]..hi[i] tonnes for fee[i] + rate[i] * x. Return the cost of at least W tonnes, or -1.
function cheapestGravel(n, W, lo, hi, fee, rate) {
  let dp = new Array(W + 1).fill(Infinity);
  dp[0] = 0;
  const key = new Array(W + 1);
  const q = new Int32Array(W + 1);
  for (let i = 0; i < n; i++) {
    const a = lo[i], b = hi[i], f = fee[i], r = rate[i];
    const nxt = dp.slice();
    for (let u = 0; u <= W; u++) key[u] = dp[u] - r * u;
    let head = 0, tail = 0;
    for (let w = a; w < W; w++) {
      while (tail > head && key[q[tail - 1]] >= key[w - a]) tail--;
      q[tail++] = w - a;
      if (q[head] < w - b) head++;
      nxt[w] = Math.min(nxt[w], key[q[head]] + f + r * w);
    }
    for (let u = Math.max(0, W - b); u <= W; u++) {
      nxt[W] = Math.min(nxt[W], dp[u] + f + r * Math.max(a, W - u));
    }
    dp = nxt;
  }
  return dp[W] < Infinity ? dp[W] : -1;
}

const n = data[0], W = data[1];
const lo = [], hi = [], fee = [], rate = [];
for (let i = 0; i < n; i++) {
  lo.push(data[2 + 4 * i]);
  hi.push(data[3 + 4 * i]);
  fee.push(data[4 + 4 * i]);
  rate.push(data[5 + 4 * i]);
}
console.log(String(cheapestGravel(n, W, lo, hi, fee, rate)));
