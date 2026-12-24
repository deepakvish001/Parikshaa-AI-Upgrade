const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function shortestTrip(n, t) {
  const INF = 1000000000;
  const size = 1 << n;
  const dp = new Int32Array(size * n).fill(INF);
  for (let i = 0; i < n; i++) dp[(1 << i) * n + i] = t[0][i + 1];
  for (let mask = 1; mask < size; mask++) {
    for (let last = 0; last < n; last++) {
      const here = dp[mask * n + last];
      if (here === INF) continue;
      for (let j = 0; j < n; j++) {
        if ((mask >> j) & 1) continue;
        const at = (mask | (1 << j)) * n + j;
        if (here + t[last + 1][j + 1] < dp[at]) dp[at] = here + t[last + 1][j + 1];
      }
    }
  }
  let best = INF;
  for (let i = 0; i < n; i++) best = Math.min(best, dp[(size - 1) * n + i]);
  return best;
}

const n = d[0];
const t = [];
for (let i = 0; i <= n; i++) t.push(d.slice(1 + i * (n + 1), 1 + (i + 1) * (n + 1)));
console.log(shortestTrip(n, t));
