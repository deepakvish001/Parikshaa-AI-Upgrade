const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, g]. Return the largest total grant.
function bestGrant(n, roads) {
  roads.sort((a, b) => b[2] - a[2]);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  let total = 0;
  for (const [u, v, g] of roads) {
    const a = find(parent, u);
    const b = find(parent, v);
    if (a !== b) {
      parent[a] = b;
      total += g;
    }
  }
  return total;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(bestGrant(n, roads)));
