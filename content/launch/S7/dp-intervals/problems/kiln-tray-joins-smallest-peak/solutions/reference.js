const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lowestHeat(p) {
  const m = p.length;
  const dp = Array.from({ length: m }, () => new Int32Array(m));
  for (let gap = 2; gap < m; gap++) {
    for (let i = 0; i + gap < m; i++) {
      const j = i + gap;
      let low = 2e9;
      for (let k = i + 1; k < j; k++) low = Math.min(low, Math.max(dp[i][k], dp[k][j], p[i] * p[k] * p[j]));
      dp[i][j] = low;
    }
  }
  return dp[0][m - 1];
}

console.log(lowestHeat(data.slice(1)));
