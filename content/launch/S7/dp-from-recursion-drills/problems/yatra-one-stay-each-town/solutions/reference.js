const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// each town: [cost1, comfort1, cost2, comfort2, cost3, comfort3]
function bestTrip(budget, towns) {
  let dp = new Array(budget + 1).fill(-1);
  dp[0] = 0;
  for (const town of towns) {
    const nxt = new Array(budget + 1).fill(-1);
    for (let k = 0; k < 3; k++) {
      const cost = town[2 * k];
      const comfort = town[2 * k + 1];
      for (let s = cost; s <= budget; s++) {
        if (dp[s - cost] >= 0) nxt[s] = Math.max(nxt[s], dp[s - cost] + comfort);
      }
    }
    dp = nxt;
  }
  return Math.max(...dp);
}

const towns = [];
for (let i = 0; i < data[0]; i++) towns.push(data.slice(2 + 6 * i, 8 + 6 * i));
console.log(bestTrip(data[1], towns));
