const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links[i] = [u, v, t, c]. Return the smallest time, or -1.
function fastestSignal(n, D, a, b, s, links) {
  if (n === 1) return 0;
  const ids = new Map();
  const tower = [];
  const channel = [];
  const out = [];
  function port(u, c) {
    const key = u * 2000000 + c;
    let x = ids.get(key);
    if (x === undefined) {
      x = out.length;
      ids.set(key, x);
      tower.push(u);
      channel.push(c);
      out.push([]);
    }
    return x;
  }
  const start = port(1, s);
  for (const [u, v, t, c] of links) {
    const x = port(u, c);
    const y = port(v, c);
    out[x].push([y, t]);
    out[y].push([x, t]);
  }
  const order = [...tower.keys()].sort((p, q) => tower[p] - tower[q] || channel[p] - channel[q]);
  let first = 0;
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    if (tower[order[first]] !== tower[x]) first = i;
    const y = i + 1 < order.length && tower[order[i + 1]] === tower[x] ? order[i + 1] : order[first];
    const gap = (((channel[y] - channel[x]) % D) + D) % D;
    if (x !== y) {
      out[x].push([y, a * gap]);
      out[y].push([x, b * gap]);
    }
  }
  const best = new Array(out.length).fill(Infinity);
  const heap = [];
  function push(d, x) {
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > d) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [d, x];
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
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
  best[start] = 0;
  push(0, start);
  while (heap.length) {
    const [d, x] = pop();
    if (d > best[x]) continue;
    if (tower[x] === n) return d;
    for (const [y, w] of out[x]) {
      if (d + w < best[y]) {
        best[y] = d + w;
        push(best[y], y);
      }
    }
  }
  return -1;
}

const [n, m, D, a, b, s] = data;
const links = [];
for (let i = 0; i < m; i++) links.push(data.slice(6 + 4 * i, 10 + 4 * i));
console.log(String(fastestSignal(n, D, a, b, s, links)));
