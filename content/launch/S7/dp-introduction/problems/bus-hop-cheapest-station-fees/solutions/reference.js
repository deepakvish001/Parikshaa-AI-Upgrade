const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestRide(fee) {
  const cost = fee.slice();
  if (cost.length > 1) cost[1] += cost[0];
  for (let i = 2; i < cost.length; i++) {
    cost[i] += Math.min(cost[i - 1], cost[i - 2]);
  }
  return cost[cost.length - 1];
}

console.log(cheapestRide(data.slice(1)));
