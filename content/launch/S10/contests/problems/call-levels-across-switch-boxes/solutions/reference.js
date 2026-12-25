const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables: [u, v, w, g]. Return the smallest total units from box 1 to box n, or -1.
function cheapestCall(n, cables) {
  if (n === 1) return 0;
  const big = 2 ** 30;
  const keys = [...new Set(cables.flatMap(([u, v, , g]) => [u * big + g, v * big + g]))].sort((x, y) => x - y);
  const at = new Map(keys.map((key, i) => [key, i]));
  const k = keys.length;
  const box = keys.map((key) => Math.floor(key / big));
  const near = keys.map(() => []);
  for (const [u, v, w, g] of cables) {
    const a = at.get(u * big + g), b = at.get(v * big + g);
    near[a].push([b, w]);
    near[b].push([a, w]);
  }
  for (let i = 0; i + 1 < k; i++)
    if (box[i] === box[i + 1]) {
      near[i].push([i + 1, keys[i + 1] - keys[i]]);
      near[i + 1].push([i, 0]);
    }
  if (k === 0 || box[0] !== 1) return -1;
  const dist = new Array(k).fill(-1);
  const heap = [[keys[0] - big, 0]];
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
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
  };
  const push = (item) => {
    let i = heap.push(item) - 1;
    while (i && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  while (heap.length) {
    const [d, s] = pop();
    if (dist[s] >= 0) continue;
    dist[s] = d;
    if (box[s] === n) return d;
    for (const [t, cost] of near[s]) if (dist[t] < 0) push([d + cost, t]);
  }
  return -1;
}

const n = data[0], m = data[1];
const cables = [];
for (let i = 0; i < m; i++) cables.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(cheapestCall(n, cables)));
