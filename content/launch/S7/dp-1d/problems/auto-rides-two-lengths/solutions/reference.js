const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0.
function cheapestTrip(n, a, b, fee) {
  const cost = new Array(n + 1).fill(Infinity);
  cost[0] = 0;
  for (let i = 1; i <= n; i++) {
    let best = Infinity;
    if (i >= a) best = cost[i - a];
    if (i >= b) best = Math.min(best, cost[i - b]);
    cost[i] = best + fee[i];
  }
  return cost[n] < Infinity ? cost[n] : -1;
}

const [n, a, b] = data;
console.log(cheapestTrip(n, a, b, [0, ...data.slice(3)]));
