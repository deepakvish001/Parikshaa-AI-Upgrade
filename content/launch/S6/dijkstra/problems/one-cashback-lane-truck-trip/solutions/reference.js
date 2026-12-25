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

// Highways are [u, v, toll], lanes are [a, b, c]. Return the least net cost, or null.
function cashbackTrip(n, highways, lanes) {
  const graph = Array.from({ length: n + 1 }, () => []);
  const back = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of highways) {
    graph[u].push([v, w]);
    back[v].push([u, w]);
  }
  const start = shortest(graph, 1);
  const finish = shortest(back, n);
  let best = start[n] >= 0 ? start[n] : null;
  for (const [a, b, c] of lanes) {
    if (start[a] < 0 || finish[b] < 0) continue;
    const cost = start[a] - c + finish[b];
    if (best === null || cost < best) best = cost;
  }
  return best;
}

const [n, m, q] = data;
const triples = [];
for (let i = 0; i < m + q; i++) triples.push(data.slice(3 + 3 * i, 6 + 3 * i));
const answer = cashbackTrip(n, triples.slice(0, m), triples.slice(m));
console.log(answer === null ? "IMPOSSIBLE" : String(answer));
