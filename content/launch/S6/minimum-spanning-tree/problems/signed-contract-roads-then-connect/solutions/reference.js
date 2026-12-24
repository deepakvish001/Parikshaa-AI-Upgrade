const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, c, s]. Return the smallest total, or -1.
function totalRepair(n, roads) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  let total = 0;
  let groups = n;
  roads.sort((p, q) => q[3] - p[3] || p[2] - q[2]);
  for (const [u, v, c, s] of roads) {
    const a = find(parent, u);
    const b = find(parent, v);
    if (s === 1 || a !== b) total += c;
    if (a !== b) {
      parent[a] = b;
      groups--;
    }
  }
  return groups === 1 ? total : -1;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(totalRepair(n, roads)));
