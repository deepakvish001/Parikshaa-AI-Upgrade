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

function shortest(graph, source) {
  const dist = new Array(graph.length).fill(-1);
  const heap = makeHeap();
  dist[source] = 0;
  heap.push(0, source);
  while (heap.size > 0) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const nd = d + w;
      if (dist[v] < 0 || nd < dist[v]) {
        dist[v] = nd;
        heap.push(nd, v);
      }
    }
  }
  return dist;
}

// Each road is [u, v, length, upkeep]. Return the least total upkeep.
function cheapestUpkeep(n, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const dist = shortest(graph, 1);
  const keep = new Array(n + 1).fill(-1);
  for (const [a, b, w, c] of roads) {
    for (const [u, v] of [[a, b], [b, a]]) {
      if (dist[u] + w === dist[v] && (keep[v] < 0 || c < keep[v])) keep[v] = c;
    }
  }
  let total = 0;
  for (let v = 2; v <= n; v++) total += keep[v];
  return total;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(cheapestUpkeep(n, roads));
