const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestFestival(n, walk, joy) {
  let dp = new Array(24).fill(-1e12);
  for (let h = 0; h < 3; h++) dp[(1 << h) * 3 + h] = joy[0][h];
  for (let i = 1; i < n; i++) {
    const next = new Array(24).fill(-1e12);
    for (let h = 0; h < 3; h++) {
      for (let mask = 1; mask < 8; mask++) {
        for (let from = 0; from < 3; from++) {
          const value = dp[mask * 3 + from] - (from !== h ? walk : 0) + joy[i][h];
          const at = (mask | (1 << h)) * 3 + h;
          if (value > next[at]) next[at] = value;
        }
      }
    }
    dp = next;
  }
  return Math.max(dp[21], dp[22], dp[23]);
}

const n = data[0];
const joy = [];
for (let i = 0; i < n; i++) joy.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(bestFestival(n, data[1], joy));
