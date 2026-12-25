const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function removalCost(h) {
  const n = h.length;
  const dp = Array.from({ length: n }, () => new Int32Array(n));
  for (let gap = 2; gap < n; gap++) {
    for (let i = 0; i + gap < n; i++) {
      const j = i + gap;
      const wall = Math.max(h[i], h[j]);
      let low = 2e9;
      for (let k = i + 1; k < j; k++) low = Math.min(low, dp[i][k] + dp[k][j] + h[k] * wall);
      dp[i][j] = low;
    }
  }
  return dp[0][n - 1];
}

console.log(removalCost(data.slice(1)));
