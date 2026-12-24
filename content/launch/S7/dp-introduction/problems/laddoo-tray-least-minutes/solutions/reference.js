const [n, a, b, c] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

function leastMinutes(n, a, b, c) {
  const cost = new Int32Array(n + 1);
  for (let x = 2; x <= n; x++) {
    let best = cost[x - 1] + a;
    if (x % 2 === 0) best = Math.min(best, cost[x / 2] + b);
    if (x % 3 === 0) best = Math.min(best, cost[x / 3] + c);
    cost[x] = best;
  }
  return cost[n];
}

console.log(leastMinutes(n, a, b, c));
