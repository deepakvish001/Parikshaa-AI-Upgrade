const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] >= item[0]) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = item;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length > 0) {
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1][0] > heap[c][0]) c++;
      if (heap[c][0] <= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}

// roads[i] is [u, v, len, open, close]. Return the latest start minute, or -1.
function latestStart(n, deadline, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, len, open, close] of roads) {
    near[u].push([v, len, open, close]);
    near[v].push([u, len, open, close]);
  }
  const late = new Array(n + 1).fill(-1);
  late[n] = deadline;
  const heap = [[deadline, n]];
  while (heap.length > 0) {
    const [t, v] = pop(heap);
    if (t < late[v]) continue;
    for (const [u, len, open, close] of near[v]) {
      const leave = Math.min(close, late[v]) - len;
      if (leave >= open && leave > late[u]) {
        late[u] = leave;
        push(heap, [leave, u]);
      }
    }
  }
  return late[1];
}

const [n, m, deadline] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 5 * i, 8 + 5 * i));
console.log(latestStart(n, deadline, roads));
