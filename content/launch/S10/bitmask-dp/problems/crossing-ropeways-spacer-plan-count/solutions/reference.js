const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i][j]: rope from lower station i to upper station j. Return [cost, plans].
function cheapestRopes(n, p, cost) {
  const size = 1 << n;
  const pop = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) pop[mask] = pop[mask >> 1] + (mask & 1);
  const best = new Array(size).fill(Infinity);
  const ways = new Array(size).fill(0);
  best[0] = 0;
  ways[0] = 1;
  for (let mask = 0; mask < size - 1; mask++) {
    if (ways[mask] === 0) continue;
    const row = cost[pop[mask]];
    for (let j = 0; j < n; j++) {
      if ((mask >> j & 1) || row[j] < 0) continue;
      const total = best[mask] + row[j] + p * pop[mask >> (j + 1)];
      const to = mask | (1 << j);
      if (total < best[to]) {
        best[to] = total;
        ways[to] = ways[mask];
      } else if (total === best[to]) {
        ways[to] += ways[mask];
      }
    }
  }
  if (ways[size - 1] === 0) return [-1, 0];
  return [best[size - 1], ways[size - 1]];
}

const n = data[0];
const p = data[1];
const cost = [];
for (let i = 0; i < n; i++) cost.push(data.slice(2 + i * n, 2 + (i + 1) * n));
console.log(cheapestRopes(n, p, cost).join(" "));
