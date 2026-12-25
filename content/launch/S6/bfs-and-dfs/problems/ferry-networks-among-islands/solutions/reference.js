const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ferry i joins u[i] and v[i]. Return the number of networks.
function countNetworks(n, u, v) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push(v[i]);
    ferry[v[i]].push(u[i]);
  }
  const seen = new Int32Array(n + 1);
  let networks = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    seen[start] = ++networks;
    const todo = [start];
    while (todo.length) {
      const x = todo.pop();
      for (const y of ferry[x])
        if (!seen[y]) {
          seen[y] = networks;
          todo.push(y);
        }
    }
  }
  return networks;
}

const [n, m] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
console.log(countNetworks(n, u, v));
