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

// Each highway is [u, v, toll]. Return the numbers (from 1) whose closure raises the toll.
function criticalHighways(n, highways) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of highways) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const first = shortest(graph, 1);
  const last = shortest(graph, n);
  const goal = first[n];
  const found = [];
  if (goal < 0) return found;
  const stretches = [];
  highways.forEach(([u, v, w], i) => {
    for (const [a, b] of [[u, v], [v, u]]) {
      if (first[a] >= 0 && first[a] + w + last[b] === goal) stretches.push([first[a], first[a] + w, i + 1]);
    }
  });
  stretches.sort((x, y) => x[0] - y[0]);
  let covered = 0;
  stretches.forEach(([start, end, number], j) => {
    if (covered <= start && (j + 1 === stretches.length || stretches[j + 1][0] >= end)) found.push(number);
    covered = Math.max(covered, end);
  });
  return found.sort((x, y) => x - y);
}

const [n, m] = data;
const highways = [];
for (let i = 0; i < m; i++) highways.push(data.slice(2 + 3 * i, 5 + 3 * i));
const found = criticalHighways(n, highways);
console.log(found.length);
if (found.length) console.log(found.join(" "));
