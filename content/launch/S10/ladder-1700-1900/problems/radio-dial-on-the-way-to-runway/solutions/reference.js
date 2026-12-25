const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total time, or -1. Each edge is [u, v, t, f].
function fastestTaxi(n, s, up, down, edges) {
  if (n === 1) return 0;
  const channels = Array.from({ length: n + 1 }, () => new Set());
  channels[1].add(s);
  for (const [u, v, , f] of edges) {
    channels[u].add(f);
    channels[v].add(f);
  }
  const ids = [null];
  const graph = [];
  for (let x = 1; x <= n; x++) {
    const here = new Map();
    let before = 0;
    for (const f of [...channels[x]].sort((a, b) => a - b)) {
      const at = graph.length;
      graph.push([]);
      if (here.size) {
        graph[at - 1].push([at, (f - before) * up]);
        graph[at].push([at - 1, (f - before) * down]);
      }
      here.set(f, at);
      before = f;
    }
    ids.push(here);
  }
  for (const [u, v, t, f] of edges) {
    const a = ids[u].get(f), b = ids[v].get(f);
    graph[a].push([b, t]);
    graph[b].push([a, t]);
  }
  const heap = [];
  const push = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (!heap.length) return top;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
    return top;
  };
  const best = new Array(graph.length).fill(Infinity);
  const goal = new Set(ids[n].values());
  const start = ids[1].get(s);
  best[start] = 0;
  push([0, start]);
  while (heap.length) {
    const [time, at] = pop();
    if (time > best[at]) continue;
    if (goal.has(at)) return time;
    for (const [to, cost] of graph[at]) {
      if (time + cost < best[to]) {
        best[to] = time + cost;
        push([best[to], to]);
      }
    }
  }
  return -1;
}

const [n, m, s, up, down] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push(data.slice(5 + 4 * i, 9 + 4 * i));
console.log(String(fastestTaxi(n, s, up, down, edges)));
