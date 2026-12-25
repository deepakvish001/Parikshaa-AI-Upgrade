const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function netCost(w) {
  const n = w.length;
  const total = [0];
  for (const x of w) total.push(total[total.length - 1] + x);
  const dp = Array.from({ length: n }, () => new Int32Array(n));
  for (let length = 2; length <= n; length++) {
    for (let i = 0; i + length <= n; i++) {
      const j = i + length - 1;
      let split = 2e9;
      for (let k = i; k < j; k++) split = Math.min(split, dp[i][k] + dp[k + 1][j]);
      dp[i][j] = split + total[j + 1] - total[i];
    }
  }
  return dp[0][n - 1];
}

console.log(netCost(data.slice(1)));
