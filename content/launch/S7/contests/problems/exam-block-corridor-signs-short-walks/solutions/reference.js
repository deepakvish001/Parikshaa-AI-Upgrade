const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Corridor i has its arrow from from[i] to to[i]. Return the fewest repaints.
function fewestTurns(n, k, from, to) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    near[from[i]].push([to[i], 0]);
    near[to[i]].push([from[i], 1]);
  }
  const parent = new Int32Array(n + 1);
  const way = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const [v, turned] of near[u]) {
      if (v !== parent[u]) {
        parent[v] = u;
        way[v] = turned;
        order.push(v);
      }
    }
  }
  const size = k + 1;
  const far = 1000000000;
  const cost = Array.from({ length: n + 1 }, () => new Int32Array(size));
  const below = new Int32Array(size);
  const above = new Int32Array(size);
  for (let i = n - 1; i > 0; i--) {
    const v = order[i];
    const u = parent[v];
    let low = far;
    for (let x = 0; x < size; x++) {
      below[x] = low;
      low = Math.min(low, cost[v][x]);
    }
    low = far;
    for (let x = size - 1; x >= 0; x--) {
      above[x] = low;
      low = Math.min(low, cost[v][x]);
    }
    for (let x = 0; x < size; x++) {
      cost[u][x] += way[v] === 0 ? Math.min(above[x], below[x] + 1) : Math.min(below[x], above[x] + 1);
    }
  }
  return Math.min(...cost[1]);
}

const n = data[0];
const k = data[1];
const from = [];
const to = [];
for (let i = 0; i < n - 1; i++) {
  from.push(data[2 + 2 * i]);
  to.push(data[3 + 2 * i]);
}
console.log(String(fewestTurns(n, k, from, to)));
