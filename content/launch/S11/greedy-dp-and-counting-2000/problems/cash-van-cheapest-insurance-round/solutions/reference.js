const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest premium for serving at least goal lakh.
function cheapestPremium(goal, a, t) {
  const stops = a.map((money, i) => [money, t[i]]);
  stops.sort((x, y) => x[0] * y[1] - y[0] * x[1]);
  const sum = a.reduce((x, y) => x + y, 0);
  const cost = new Array(sum + 1).fill(Infinity);
  cost[0] = 0;
  let total = 0;
  for (const [money, minutes] of stops) {
    total += money;
    for (let m = total; m >= money; m--) cost[m] = Math.min(cost[m], cost[m - money] + minutes * m);
  }
  let best = Infinity;
  for (let m = goal; m <= sum; m++) best = Math.min(best, cost[m]);
  return best;
}

const n = data[0];
const a = [];
const t = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  t.push(data[3 + 2 * i]);
}
console.log(String(cheapestPremium(data[1], a, t)));
