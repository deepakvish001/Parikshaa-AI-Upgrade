const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// g[i-1] is the grain of nest i. Return [surviving colonies, nests in them].
function winterSurvivors(n, g, u, v, need) {
  const trail = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    trail[u[i]].push(v[i]);
    trail[v[i]].push(u[i]);
  }
  const seen = new Int32Array(n + 1);
  let alive = 0, nests = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    seen[start] = 1;
    const todo = [start];
    let grain = 0, size = 0;
    while (todo.length) {
      const x = todo.pop();
      grain += g[x - 1];
      size++;
      for (const y of trail[x])
        if (!seen[y]) {
          seen[y] = 1;
          todo.push(y);
        }
    }
    if (grain >= need * size) {
      alive++;
      nests += size;
    }
  }
  return [alive, nests];
}

const [n, m, need] = data;
const g = data.slice(3, 3 + n);
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + n + 2 * i]);
  v.push(data[4 + n + 2 * i]);
}
console.log(winterSurvivors(n, g, u, v, need).join(" "));
