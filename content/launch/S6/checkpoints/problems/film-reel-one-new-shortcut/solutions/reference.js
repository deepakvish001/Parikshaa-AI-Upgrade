const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let at = heap.length;
  heap.push(item);
  while (at > 0 && heap[(at - 1) >> 1][0] > item[0]) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = item;
}
function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  let k = 0;
  while (2 * k + 1 < heap.length) {
    let c = 2 * k + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[k] = heap[c];
    k = c;
  }
  if (heap.length) heap[k] = last;
  return top;
}
// roads and offers hold [a, b, minutes]. Return [time, offer number].
function bestShortcut(n, roads, offers) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, t] of roads) {
    graph[a].push([b, t]);
    graph[b].push([a, t]);
  }
  const times = (source) => {
    const dist = new Array(n + 1).fill(Infinity);
    dist[source] = 0;
    const heap = [[0, source]];
    while (heap.length) {
      const [d, u] = pop(heap);
      if (d > dist[u]) continue;
      for (const [v, t] of graph[u])
        if (d + t < dist[v]) {
          dist[v] = d + t;
          push(heap, [d + t, v]);
        }
    }
    return dist;
  };
  const start = times(1);
  const stop = times(n);
  let best = start[n];
  let pick = 0;
  offers.forEach(([a, b, w], i) => {
    const t = Math.min(start[a] + w + stop[b], start[b] + w + stop[a]);
    if (t < best) {
      best = t;
      pick = i + 1;
    }
  });
  return [best === Infinity ? -1 : best, pick];
}

const [n, m, k] = data;
const edges = [];
for (let i = 0; i < m + k; i++) edges.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(bestShortcut(n, edges.slice(0, m), edges.slice(m)).join(" "));
