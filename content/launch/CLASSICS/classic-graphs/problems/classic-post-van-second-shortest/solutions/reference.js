const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function pushItem(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = item;
}

function popItem(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let child = 2 * i + 1;
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
      if (heap[child][0] >= last[0]) break;
      heap[i] = heap[child];
      i = child;
    }
    heap[i] = last;
  }
  return top;
}

// roads holds [u, v, w] for every two-way road. Return the second best length, or -1.
function secondRoute(n, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const first = new Array(n + 1).fill(Infinity);
  const second = new Array(n + 1).fill(Infinity);
  first[1] = 0;
  const heap = [[0, 1]];
  while (heap.length > 0) {
    const [length, office] = popItem(heap);
    if (length > second[office]) continue;
    for (const [nxt, w] of graph[office]) {
      const total = length + w;
      if (total < first[nxt]) {
        second[nxt] = first[nxt];
        first[nxt] = total;
        pushItem(heap, [total, nxt]);
      } else if (first[nxt] < total && total < second[nxt]) {
        second[nxt] = total;
        pushItem(heap, [total, nxt]);
      }
    }
  }
  return second[n] === Infinity ? -1 : second[n];
}

const n = data[0];
const roads = [];
for (let i = 0; i < data[1]; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(secondRoute(n, roads)));
