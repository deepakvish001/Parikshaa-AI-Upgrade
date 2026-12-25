const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the chambers the ant cannot reach from s, in increasing order.
function unreachedChambers(n, u, v, s) {
  const tunnel = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    tunnel[u[i]].push(v[i]);
    tunnel[v[i]].push(u[i]);
  }
  const seen = new Int32Array(n + 1);
  seen[s] = 1;
  const todo = [s];
  while (todo.length) {
    const x = todo.pop();
    for (const y of tunnel[x])
      if (!seen[y]) {
        seen[y] = 1;
        todo.push(y);
      }
  }
  const rest = [];
  for (let c = 1; c <= n; c++) if (!seen[c]) rest.push(c);
  return rest;
}

const [n, m, s] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
const rest = unreachedChambers(n, u, v, s);
console.log(rest.length);
if (rest.length) console.log(rest.join(" "));
