const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestStock(n, M, S, cost, area, gain) {
  const best = Array.from({ length: M + 1 }, () => new Array(S + 1).fill(0));
  for (let i = 0; i < n; i++) {
    for (let money = M; money >= cost[i]; money--) {
      for (let room = S; room >= area[i]; room--) {
        best[money][room] = Math.max(best[money][room], best[money - cost[i]][room - area[i]] + gain[i]);
      }
    }
  }
  return best[M][S];
}

const n = data[0], M = data[1], S = data[2];
const cost = [], area = [], gain = [];
for (let i = 0; i < n; i++) {
  cost.push(data[3 + 3 * i]);
  area.push(data[4 + 3 * i]);
  gain.push(data[5 + 3 * i]);
}
console.log(bestStock(n, M, S, cost, area, gain));
