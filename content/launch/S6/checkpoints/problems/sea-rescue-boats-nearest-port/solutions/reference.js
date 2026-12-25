const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes is a list of [u, v]. Return the count of each base and then the unreachable count.
function portsServed(n, routes, bases) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of routes) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const owner = new Int32Array(n + 1);
  const queue = [...bases].sort((a, b) => a - b);
  for (const b of queue) owner[b] = b;
  for (let i = 0; i < queue.length; i++) {
    const x = queue[i];
    for (const y of adj[x]) {
      if (!owner[y]) {
        owner[y] = owner[x];
        queue.push(y);
      }
    }
  }
  const served = new Int32Array(n + 1);
  for (let x = 1; x <= n; x++) served[owner[x]]++;
  return [...bases.map((b) => served[b]), served[0]];
}

const [n, m] = data;
const routes = [];
for (let i = 0; i < m; i++) routes.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(portsServed(n, routes, data.slice(3 + 2 * m)).join(" "));
