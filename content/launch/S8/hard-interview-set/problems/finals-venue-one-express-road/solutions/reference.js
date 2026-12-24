const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastTravel(n, teams, roads) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, t] of roads) {
    g[u].push([v, t]);
    g[v].push([u, t]);
  }
  const parent = new Int32Array(n + 1), up = new Int32Array(n + 1), order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const [y, t] of g[x])
      if (y !== parent[x]) {
        parent[y] = x;
        up[y] = t;
        order.push(y);
      }
  }
  const side = [0, ...teams];
  const every = teams.reduce((a, b) => a + b, 0);
  let total = 0, largest = 0;
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const cost = up[x] * Math.min(side[x], every - side[x]);
    total += cost;
    largest = Math.max(largest, cost);
    side[parent[x]] += side[x];
  }
  return total - largest;
}

const n = data[0];
const roads = [];
for (let i = n + 1; i < data.length; i += 3) roads.push(data.slice(i, i + 3));
console.log(String(leastTravel(n, data.slice(1, n + 1), roads)));
