const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[0] is village 1. paths holds [u, v, w]. Return the fewest minutes.
function rescueTime(n, fare, price, need, paths) {
  const bits = price.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of paths) {
    adj[u - 1].push([v - 1, w]);
    adj[v - 1].push([u - 1, w]);
  }
  const lands = Array.from({ length: 1 << bits }, () => []);
  need.forEach((s, i) => lands[s].push(i));
  const far = new Array(n + (1 << bits)).fill(Infinity);
  const heap = [];
  const reach = (node, time) => {
    if (time >= far[node]) return;
    far[node] = time;
    let j = heap.length;
    heap.push(null);
    while (j && time < heap[(j - 1) >> 1][0]) {
      heap[j] = heap[(j - 1) >> 1];
      j = (j - 1) >> 1;
    }
    heap[j] = [time, node];
  };
  reach(0, 0);
  while (heap.length) {
    const [d, x] = heap[0];
    const last = heap.pop();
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
    if (d !== far[x]) continue;
    if (x === n - 1) return d;
    if (x < n) {
      reach(n + need[x], d + fare);
      for (const [v, w] of adj[x]) reach(v, d + w);
    } else {
      const s = x - n;
      for (const v of lands[s]) reach(v, d);
      for (let b = 0; b < bits; b++) reach(n + (s ^ (1 << b)), (s >> b) & 1 ? d : d + price[b]);
    }
  }
  return -1;
}

const [n, m, bits, fare] = data;
const price = data.slice(4, 4 + bits);
const need = data.slice(4 + bits, 4 + bits + n);
const paths = [];
for (let i = 0, at = 4 + bits + n; i < m; i++, at += 3) paths.push(data.slice(at, at + 3));
console.log(String(rescueTime(n, fare, price, need, paths)));
