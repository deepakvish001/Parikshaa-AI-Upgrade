const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, c]. Return the smallest total cost, or -1.
function minRepair(n, roads) {
  roads.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  let total = 0;
  let groups = n;
  for (const [u, v, c] of roads) {
    const a = find(parent, u);
    const b = find(parent, v);
    if (a !== b) {
      parent[a] = b;
      total += c;
      groups--;
    }
  }
  return groups === 1 ? total : -1;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(minRepair(n, roads)));
