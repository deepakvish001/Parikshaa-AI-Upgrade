const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestFeast(n, P, plates, cost) {
  const top = P + Math.max(...plates);
  const INF = 1000000000;
  const low = new Array(top + 1).fill(INF);
  low[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let total = top; total >= plates[i]; total--) {
      low[total] = Math.min(low[total], low[total - plates[i]] + cost[i]);
    }
  }
  let money = INF, got = -1;
  for (let total = P; total <= top; total++) {
    if (low[total] < INF && low[total] <= money) {
      money = low[total];
      got = total;
    }
  }
  return got < 0 ? [-1, -1] : [money, got];
}

const n = data[0], P = data[1];
const plates = [], cost = [];
for (let i = 0; i < n; i++) {
  plates.push(data[2 + 2 * i]);
  cost.push(data[3 + 2 * i]);
}
console.log(cheapestFeast(n, P, plates, cost).join(" "));
