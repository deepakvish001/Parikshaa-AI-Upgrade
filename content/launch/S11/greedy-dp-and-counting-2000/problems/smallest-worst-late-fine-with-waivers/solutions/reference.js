const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest possible largest fine after at most k waivers.
function smallestWorstFine(k, t, d, w) {
  const n = t.length;
  const last = new Float64Array(n);
  const order = [];
  for (let i = 0; i < n; i++) order.push(i);
  const heap = new Int32Array(n + 1);
  const waivers = (limit) => {
    for (let i = 0; i < n; i++) last[i] = d[i] + Math.floor(limit / w[i]);
    order.sort((a, b) => last[a] - last[b]);
    let size = 0;
    let busy = 0;
    let dropped = 0;
    for (const i of order) {
      const need = t[i];
      let at = size++;
      busy += need;
      while (at > 0 && heap[(at - 1) >> 1] < need) {
        heap[at] = heap[(at - 1) >> 1];
        at = (at - 1) >> 1;
      }
      heap[at] = need;
      if (busy > last[i]) {
        busy -= heap[0];
        dropped++;
        const moved = heap[--size];
        let p = 0;
        while (2 * p + 1 < size) {
          let c = 2 * p + 1;
          if (c + 1 < size && heap[c + 1] > heap[c]) c++;
          if (heap[c] <= moved) break;
          heap[p] = heap[c];
          p = c;
        }
        heap[p] = moved;
      }
    }
    return dropped;
  };
  let low = 0;
  let high = Math.max(...w) * t.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (waivers(mid) <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const t = [];
const d = [];
const w = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(String(smallestWorstFine(data[1], t, d, w)));
