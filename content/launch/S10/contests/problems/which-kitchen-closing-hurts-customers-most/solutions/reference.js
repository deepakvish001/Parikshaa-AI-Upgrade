const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function pushItem(heap, item) {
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

function popItem(heap) {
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
}

// customers[0] belongs to junction 1; roads holds [u, v, w]. Return [kitchen, stranded, extra].
function worstClosure(n, customers, kitchens, roads) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) out[u].push([v, w]);
  const t1 = new Array(n + 1).fill(0), t2 = new Array(n + 1).fill(0);
  const s1 = new Int32Array(n + 1), s2 = new Int32Array(n + 1);
  const heap = [];
  for (const x of kitchens) pushItem(heap, [0, x, x]);
  while (heap.length) {
    const [time, v, source] = popItem(heap);
    if (!s1[v]) {
      s1[v] = source;
      t1[v] = time;
    } else if (!s2[v] && s1[v] !== source) {
      s2[v] = source;
      t2[v] = time;
    } else {
      continue;
    }
    for (const [u, w] of out[v])
      if (!s2[u]) pushItem(heap, [time + w, u, source]);
  }
  const stranded = new Array(n + 1).fill(0), extra = new Array(n + 1).fill(0);
  for (let v = 1; v <= n; v++) {
    if (!s1[v]) continue;
    if (!s2[v]) stranded[s1[v]] += customers[v - 1];
    else extra[s1[v]] += customers[v - 1] * (t2[v] - t1[v]);
  }
  let best = 0;
  for (const x of kitchens) {
    if (!best || stranded[x] > stranded[best] ||
        (stranded[x] === stranded[best] && (extra[x] > extra[best] || (extra[x] === extra[best] && x < best))))
      best = x;
  }
  return [best, stranded[best], extra[best]];
}

const [n, m, k] = data;
const customers = data.slice(3, 3 + n);
const kitchens = data.slice(3 + n, 3 + n + k);
const roads = [];
for (let i = 3 + n + k; i + 2 < data.length; i += 3) roads.push([data[i], data[i + 1], data[i + 2]]);
console.log(worstClosure(n, customers, kitchens, roads).join(" "));
