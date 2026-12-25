const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function glazeCost(s, w) {
  const n = s.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(n + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      let low = dp[i][j] + w[s.charCodeAt(j) - 97];
      for (let k = i; k < j; k++) if (s[k] === s[j]) low = Math.min(low, dp[i][k + 1] + dp[k + 1][j]);
      dp[i][j + 1] = low;
    }
  }
  return dp[0][n];
}

console.log(glazeCost(data[0], data.slice(1).map(Number)));
