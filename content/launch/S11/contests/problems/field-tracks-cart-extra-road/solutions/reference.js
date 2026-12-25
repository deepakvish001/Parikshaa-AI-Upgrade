const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, v) {
  while (parent[v] !== v) {
    parent[v] = parent[parent[v]];
    v = parent[v];
  }
  return v;
}

// Kilns are 1..n, x[0] belongs to kiln 1. Track j joins a[j] and b[j].
function extraRoad(n, m, s, x, a, b) {
  const parent = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const degree = new Int32Array(n + 1);
  for (let j = 0; j < m; j++) {
    degree[a[j]]++;
    degree[b[j]]++;
    parent[root(parent, a[j])] = root(parent, b[j]);
  }
  const need = [];
  for (let v = 1; v <= n; v++) if (degree[v] > 0 || v === s) need.push(v);
  let total = 0;
  let odd = 0;
  const spare = [];
  for (let i = 0; i + 1 < need.length; i++) {
    const u = need[i];
    const v = need[i + 1];
    odd += degree[u] % 2;
    const gap = x[v - 1] - x[u - 1];
    if (odd % 2) {
      total += gap;
      parent[root(parent, u)] = root(parent, v);
    } else {
      spare.push([gap, u, v]);
    }
  }
  spare.sort((p, q) => p[0] - q[0]);
  for (const [gap, u, v] of spare) {
    if (root(parent, u) !== root(parent, v)) {
      parent[root(parent, u)] = root(parent, v);
      total += 2 * gap;
    }
  }
  return total;
}

const [n, m, s] = data;
const x = data.slice(3, n + 3);
const a = [];
const b = [];
for (let j = 0; j < m; j++) {
  a.push(data[n + 3 + 2 * j]);
  b.push(data[n + 4 + 2 * j]);
}
console.log(extraRoad(n, m, s, x, a, b));
