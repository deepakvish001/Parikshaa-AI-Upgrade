const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSuggestions(n, edges, s) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const mark = new Int8Array(n + 1).fill(-1);
  mark[s] = 0;
  for (const y of adj[s]) mark[y] = 1;
  let total = 0;
  for (const y of adj[s]) {
    for (const x of adj[y]) {
      if (mark[x] < 0) {
        mark[x] = 2;
        total++;
      }
    }
  }
  return total;
}

const [n, m, s] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(countSuggestions(n, edges, s));
