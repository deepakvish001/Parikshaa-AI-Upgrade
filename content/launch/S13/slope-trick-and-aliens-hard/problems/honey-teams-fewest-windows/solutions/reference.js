const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest number of teams that brings at least need kg, or -1.
function fewestTeams(n, width, need, kilos) {
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + kilos[i];
  const dp = new Float64Array(n + 1), num = new Int32Array(n + 1);
  const plan = (fee) => {
    for (let i = width; i <= n; i++) {
      const take = dp[i - width] + pre[i] - pre[i - width] - fee;
      const teams = num[i - width] + 1;
      if (take > dp[i - 1] || (take === dp[i - 1] && teams > num[i - 1])) {
        dp[i] = take;
        num[i] = teams;
      } else {
        dp[i] = dp[i - 1];
        num[i] = num[i - 1];
      }
    }
    return dp[n];
  };
  if (plan(0) < need) return -1;
  let lo = 1, hi = 1;
  for (let i = width; i <= n; i++) hi = Math.max(hi, pre[i] - pre[i - width] + 1);
  while (hi - lo > 1) {
    const fee = Math.floor((lo + hi) / 2);
    const score = plan(fee);
    if (score + fee * num[n] >= need) lo = fee;
    else hi = fee;
  }
  return Math.ceil((need - plan(lo)) / lo);
}

console.log(fewestTeams(data[0], data[1], data[2], data.slice(3)));
