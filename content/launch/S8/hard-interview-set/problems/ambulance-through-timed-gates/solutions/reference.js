const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// each road is [u, v, w, g, r]
function earliestArrival(n, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w, g, r] of roads) {
    if (w > g) continue;
    graph[u].push([v, w, g, g + r]);
    graph[v].push([u, w, g, g + r]);
  }
  const best = new Array(n + 1).fill(-1);
  best[1] = 0;
  const heap = [[0, 1]];
  const push = (item) => {
    let at = heap.length;
    heap.push(item);
    while (at > 0 && heap[(at - 1) >> 1][0] > item[0]) {
      heap[at] = heap[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    heap[at] = item;
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    const size = heap.length;
    let at = 0;
    while (2 * at + 1 < size) {
      let c = 2 * at + 1;
      if (c + 1 < size && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[at] = heap[c];
      at = c;
    }
    if (size) heap[at] = last;
    return top;
  };
  while (heap.length) {
    const [t, u] = pop();
    if (t > best[u]) continue;
    if (u === n) return t;
    for (const [v, w, g, c] of graph[u]) {
      const p = t % c;
      const arrive = (p + w <= g ? t : t + c - p) + w;
      if (best[v] < 0 || arrive < best[v]) {
        best[v] = arrive;
        push([arrive, v]);
      }
    }
  }
  return -1;
}

const roads = [];
for (let i = 0; i < data[1]; i++) roads.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(earliestArrival(data[0], roads));
