const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const a = [];
  return {
    get size() { return a.length; },
    push(d, v) {
      let i = a.length;
      a.push(null);
      while (i > 0 && a[(i - 1) >> 1][0] > d) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = [d, v];
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      let i = 0;
      while (2 * i + 1 < a.length) {
        let c = 2 * i + 1;
        if (c + 1 < a.length && a[c + 1][0] < a[c][0]) c++;
        if (a[c][0] >= last[0]) break;
        a[i] = a[c];
        i = c;
      }
      if (a.length > 0) a[i] = last;
      return top;
    },
  };
}

// Each road is [u, v, km]. Return the warehouse of towns 1..n (0 if none).
function servingWarehouse(n, warehouses, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const dist = new Array(n + 1).fill(-1);
  const owner = new Array(n + 1).fill(0);
  const heap = makeHeap();
  for (const s of warehouses) {
    dist[s] = 0;
    owner[s] = s;
    heap.push(0, s);
  }
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const nd = d + w;
      if (dist[v] < 0 || nd < dist[v]) {
        dist[v] = nd;
        owner[v] = owner[u];
        heap.push(nd, v);
      } else if (nd === dist[v] && owner[u] < owner[v]) {
        owner[v] = owner[u];
      }
    }
  }
  return owner.slice(1);
}

const [n, m, k] = data;
const warehouses = data.slice(3, 3 + k);
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + k + 3 * i, 6 + k + 3 * i));
console.log(servingWarehouse(n, warehouses, roads).join(" "));
