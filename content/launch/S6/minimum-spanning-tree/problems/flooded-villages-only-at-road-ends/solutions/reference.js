const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// flooded[i] for i = 1..n is 0 or 1; each road is [u, v, c]. Return the cost, or -1.
function floodPlan(n, flooded, roads) {
  if (n === 1) return 0;
  roads.sort((a, b) => a[2] - b[2]);
  let dry = n;
  for (let i = 1; i <= n; i++) dry -= flooded[i];
  if (dry === 0) return n === 2 && roads.length > 0 ? roads[0][2] : -1;
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const hang = new Array(n + 1).fill(0);
  let total = 0;
  let groups = dry;
  for (const [u, v, c] of roads) {
    if (flooded[u] !== flooded[v]) {
      const wet = flooded[u] ? u : v;
      if (!hang[wet]) hang[wet] = c;
    } else if (!flooded[u]) {
      const a = find(parent, u);
      const b = find(parent, v);
      if (a !== b) {
        parent[a] = b;
        total += c;
        groups--;
      }
    }
  }
  if (groups > 1) return -1;
  for (let i = 1; i <= n; i++) {
    if (!flooded[i]) continue;
    if (!hang[i]) return -1;
    total += hang[i];
  }
  return total;
}

const [n, m] = data;
const flooded = [0, ...data.slice(2, 2 + n)];
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(String(floodPlan(n, flooded, roads)));
