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
  const top = heap[0], last = heap.pop();
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  if (heap.length) heap[i] = last;
  return top;
}

function evenDelays(n, links) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of links) {
    adj[u - 1].push([v - 1, w]);
    adj[v - 1].push([u - 1, w]);
  }
  const best = new Array(2 * n).fill(Infinity);
  best[0] = 0;
  const heap = [[0, 0]];
  while (heap.length) {
    const [d, s] = pop(heap);
    if (d > best[s]) continue;
    const u = s >> 1, odd = s & 1;
    for (const [v, w] of adj[u]) {
      const t = 2 * v + 1 - odd;
      if (d + w < best[t]) {
        best[t] = d + w;
        push(heap, [d + w, t]);
      }
    }
  }
  const answer = [];
  for (let i = 0; i < n; i++) answer.push(best[2 * i] === Infinity ? -1 : best[2 * i]);
  return answer;
}

const [n, m] = data;
const links = [];
for (let i = 0; i < m; i++) links.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(evenDelays(n, links).join(" "));
