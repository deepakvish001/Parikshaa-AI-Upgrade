const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestMarks(n, cap, gain) {
  let dp = new Array(cap + 1).fill(-1);
  dp[cap] = 0;
  for (let i = 0; i < n; i++) {
    const next = new Array(cap + 1).fill(-1);
    for (let e = 0; e <= cap; e++) {
      if (dp[e] < 0) continue;
      const up = Math.min(cap, e + 2);
      next[up] = Math.max(next[up], dp[e]);
      if (e > 0) next[e - 1] = Math.max(next[e - 1], dp[e] + gain[i]);
    }
    dp = next;
  }
  return Math.max(...dp);
}

console.log(bestMarks(data[0], data[1], data.slice(2)));
