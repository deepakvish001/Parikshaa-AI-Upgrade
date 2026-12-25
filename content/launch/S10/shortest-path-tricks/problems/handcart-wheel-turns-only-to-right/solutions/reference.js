const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(heap, item) {
  let i = heap.length;
  heap.push(item);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= item[0]) break;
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
      if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
      if (heap[c][0] >= last[0]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}

// roads[i] is [u, v, len, a, b]. Return the fewest seconds, or -1.
function quickestCart(n, roads) {
  if (n === 1) return 0;
  const full = 360000;
  const ends = 2 * roads.length;
  const at = Array.from({ length: n + 1 }, () => []);
  const where = [];
  for (let end = 0; end < ends; end++) {
    const r = roads[end >> 1];
    const x = r[end % 2];
    const side = r[3 + (end % 2)];
    where.push(x);
    at[x].push([side, 1, end]);
    at[x].push([(side + full / 2) % full, 0, ends + end]);
  }
  const after = new Array(2 * ends);
  const turn = new Array(2 * ends);
  for (const ring of at) {
    ring.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    ring.forEach((here, i) => {
      const next = ring[(i + 1) % ring.length];
      after[here[2]] = next[2];
      turn[here[2]] = (next[0] - here[0] + full) % full;
    });
  }
  const dist = new Array(2 * ends).fill(Infinity);
  const heap = [];
  const offer = (y, d) => {
    if (d < dist[y]) {
      dist[y] = d;
      push(heap, [d, y]);
    }
  };
  for (const point of at[1]) offer(point[2], 0);
  while (heap.length > 0) {
    const [d, x] = pop(heap);
    if (d > dist[x]) continue;
    if (x >= ends && where[x - ends] === n) return d;
    offer(after[x], d + turn[x]);
    if (x < ends) offer(ends + (x ^ 1), d + roads[x >> 1][2]);
  }
  return -1;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(quickestCart(n, roads));
