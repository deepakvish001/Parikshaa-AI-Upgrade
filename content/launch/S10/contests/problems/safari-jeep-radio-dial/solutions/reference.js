const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let j = 2 * i + 1;
      if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
      if (heap[j][0] >= last[0]) break;
      heap[i] = heap[j];
      i = j;
    }
    heap[i] = last;
  }
  return top;
}

// Track i joins u[i] and v[i], takes w[i] minutes on channel c[i]. Return the fewest minutes, or -1.
function quickestDrive(n, m, s, u, v, w, c) {
  if (n === 1) return 0;
  const channels = Array.from({ length: n + 1 }, () => []);
  channels[1].push(s);
  for (let i = 0; i < m; i++) {
    channels[u[i]].push(c[i]);
    channels[v[i]].push(c[i]);
  }
  const where = Array.from({ length: n + 1 }, () => new Map());
  const camp = [], graph = [];
  for (let x = 1; x <= n; x++) {
    channels[x].sort((a, b) => a - b);
    let before = -1;
    for (const ch of channels[x]) {
      if (where[x].has(ch)) continue;
      const id = camp.length;
      where[x].set(ch, id);
      camp.push(x);
      graph.push([]);
      if (before >= 0) {
        graph[id].push([id - 1, ch - before]);
        graph[id - 1].push([id, ch - before]);
      }
      before = ch;
    }
  }
  for (let i = 0; i < m; i++) {
    const a = where[u[i]].get(c[i]), b = where[v[i]].get(c[i]);
    graph[a].push([b, w[i]]);
    graph[b].push([a, w[i]]);
  }
  const dist = new Array(camp.length).fill(-1);
  const start = where[1].get(s);
  dist[start] = 0;
  const heap = [[0, start]];
  while (heap.length > 0) {
    const [d, x] = pop(heap);
    if (d !== dist[x]) continue;
    if (camp[x] === n) return d;
    for (const [y, t] of graph[x]) {
      if (dist[y] < 0 || d + t < dist[y]) {
        dist[y] = d + t;
        push(heap, [dist[y], y]);
      }
    }
  }
  return -1;
}

const n = data[0], m = data[1], s = data[2];
const u = [], v = [], w = [], c = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 4 * i]);
  v.push(data[4 + 4 * i]);
  w.push(data[5 + 4 * i]);
  c.push(data[6 + 4 * i]);
}
console.log(String(quickestDrive(n, m, s, u, v, w, c)));
