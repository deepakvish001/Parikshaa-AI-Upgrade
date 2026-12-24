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

// Each street is [u, v, minutes]. Return [minute, point], or [] if impossible.
function handover(n, streets, a, b, c) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of streets) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const one = shortest(graph, a);
  const two = shortest(graph, b);
  const three = shortest(graph, c);
  let best = [];
  for (let x = 1; x <= n; x++) {
    if (one[x] < 0 || two[x] < 0 || three[x] < 0) continue;
    const minute = Math.max(one[x], two[x]) + three[x];
    if (best.length === 0 || minute < best[0]) best = [minute, x];
  }
  return best;
}

const [n, m, a, b, c] = data;
const streets = [];
for (let i = 0; i < m; i++) streets.push(data.slice(5 + 3 * i, 8 + 3 * i));
const answer = handover(n, streets, a, b, c);
console.log(answer.length ? answer.join(" ") : "-1");
