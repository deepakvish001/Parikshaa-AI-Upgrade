const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x: positions of the posts, increasing. ropes: array of [u, v], posts from 1. Return the cost.
function cheapestRopes(x, ropes) {
  const n = x.length;
  const parent = Int32Array.from({ length: n }, (_, i) => i);
  const root = (a) => {
    while (parent[a] !== a) a = parent[a] = parent[parent[a]];
    return a;
  };
  const degree = new Int32Array(n);
  for (const [u, v] of ropes) {
    degree[u - 1]++;
    degree[v - 1]++;
    const a = root(u - 1);
    parent[a] = root(v - 1);
  }
  let total = 0;
  let crossing = 0;
  for (let i = 0; i + 1 < n; i++) {
    crossing ^= degree[i] & 1;
    if (crossing) {
      total += x[i + 1] - x[i];
      const a = root(i);
      parent[a] = root(i + 1);
    }
  }
  const links = [];
  let last = -1;
  for (let i = 0; i < n; i++) {
    if (!degree[i]) continue;
    if (last >= 0) links.push([x[i] - x[last], last, i]);
    last = i;
  }
  links.sort((p, q) => p[0] - q[0]);
  for (const [length, a, b] of links) {
    const ra = root(a);
    const rb = root(b);
    if (ra !== rb) {
      parent[ra] = rb;
      total += 2 * length;
    }
  }
  return total;
}

const [n, m] = data;
const x = data.slice(2, 2 + n);
const ropes = [];
for (let i = 0; i < m; i++) ropes.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(String(cheapestRopes(x, ropes)));
