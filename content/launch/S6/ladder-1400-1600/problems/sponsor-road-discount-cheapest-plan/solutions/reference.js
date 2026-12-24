const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] is [u, v, w, s]. Returns [amount, road number].
function bestPlan(n, roads) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const above = new Array(n + 1).fill(0);
  let total = 0;
  let joined = 0;
  for (const [u, v, w] of roads.slice().sort((x, y) => x[2] - y[2])) {
    let a = u;
    let b = v;
    while (parent[a] !== a) a = parent[a];
    while (parent[b] !== b) b = parent[b];
    if (a === b) continue;
    if (size[a] > size[b]) [a, b] = [b, a];
    parent[a] = b;
    above[a] = w;
    size[b] += size[a];
    total += w;
    joined++;
  }
  if (joined !== n - 1) return [-1, 0];
  let best = total;
  let pick = 0;
  roads.forEach(([a, b, w, s], j) => {
    let u = a;
    let v = b;
    let high = 0;
    while (u !== v) {
      if (parent[u] === u || (parent[v] !== v && above[v] < above[u])) {
        high = Math.max(high, above[v]);
        v = parent[v];
      } else {
        high = Math.max(high, above[u]);
        u = parent[u];
      }
    }
    const value = total + w - high - s;
    if (value < best) {
      best = value;
      pick = j + 1;
    }
  });
  return [best, pick];
}

const n = data[0];
const m = data[1];
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(bestPlan(n, roads).join(" "));
