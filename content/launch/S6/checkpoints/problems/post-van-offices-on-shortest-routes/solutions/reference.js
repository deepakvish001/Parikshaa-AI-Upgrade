const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [a, b]. Return [length, possible, certain].
function routeOffices(n, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of roads) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const search = (source) => {
    const dist = new Int32Array(n + 1).fill(-1);
    dist[source] = 0;
    const order = [source];
    for (let h = 0; h < order.length; h++) {
      const u = order[h];
      for (const v of graph[u])
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          order.push(v);
        }
    }
    return dist;
  };
  const start = search(1);
  const stop = search(n);
  const length = start[n];
  if (length < 0) return [-1, 0, 0];
  const layer = new Int32Array(length + 1);
  for (let v = 1; v <= n; v++) if (start[v] >= 0 && start[v] + stop[v] === length) layer[start[v]]++;
  let possible = 0;
  let certain = 0;
  for (const c of layer) {
    possible += c;
    if (c === 1) certain++;
  }
  return [length, possible, certain];
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(routeOffices(n, roads).join(" "));
