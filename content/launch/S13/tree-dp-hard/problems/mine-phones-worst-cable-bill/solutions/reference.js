const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i], w[i] for i = 2..n and a[i] for i = 1..n. Return the largest profit.
function bestProfit(n, m, up, w, a) {
  const k = 2 * m;
  const dp = a.map((x) => [0, x]);
  for (let v = n; v > 1; v--) {
    const below = dp[v].map((x, j) => x - w[v] * Math.min(j, k - j));
    dp[v] = null;
    const mine = dp[up[v]];
    const out = new Array(Math.min(k, below.length + mine.length - 2) + 1).fill(-Infinity);
    for (let i = 0; i < mine.length; i++) {
      for (let j = 0; j < below.length && i + j <= k; j++) {
        const x = mine[i] + below[j];
        if (x > out[i + j]) out[i + j] = x;
      }
    }
    dp[up[v]] = out;
  }
  return dp[1][k];
}

const [n, m] = data;
const a = [0, ...data.slice(2, 2 + n)];
const up = [0, 0];
const w = [0, 0];
for (let i = 2; i <= n; i++) {
  up.push(data[2 + n + 2 * (i - 2)]);
  w.push(data[3 + n + 2 * (i - 2)]);
}
console.log(String(bestProfit(n, m, up, w, a)));
