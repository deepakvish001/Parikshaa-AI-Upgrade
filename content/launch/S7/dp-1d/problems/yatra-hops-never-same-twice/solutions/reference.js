const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee[i] is the fee of halt i, for i = 1..n; fee[0] is 0.
function cheapestYatra(fee) {
  const n = fee.length - 1;
  const cost = [[0, 0, 0]];
  for (let i = 1; i <= n; i++) {
    cost.push([Infinity, Infinity, Infinity]);
    for (let d = 0; d < 3; d++) {
      const j = i - d - 1;
      if (j >= 0) cost[i][d] = fee[i] + Math.min(cost[j][(d + 1) % 3], cost[j][(d + 2) % 3]);
    }
  }
  return Math.min(...cost[n]);
}

console.log(cheapestYatra([0, ...data.slice(1)]));
