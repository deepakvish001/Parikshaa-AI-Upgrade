const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countOrders(n, can) {
  const MOD = 1000000007;
  const dp = new Int32Array(1 << n);
  dp[0] = 1;
  for (let mask = 0; mask + 1 < 1 << n; mask++) {
    if (!dp[mask]) continue;
    let slot = 0;
    for (let x = mask; x; x &= x - 1) slot++;
    for (let p = 0; p < n; p++) {
      if ((mask >> p) & 1 || can[p][slot] !== "1") continue;
      dp[mask | (1 << p)] = (dp[mask | (1 << p)] + dp[mask]) % MOD;
    }
  }
  return dp[(1 << n) - 1];
}

console.log(countOrders(Number(data[0]), data.slice(1)));
