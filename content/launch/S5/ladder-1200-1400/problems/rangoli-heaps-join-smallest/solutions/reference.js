const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// The total stays below about 10^16, and every sum below 10^11: both far below 2^53, so Numbers are exact.
function joinCost(w) {
  const n = w.length;
  const val = w.slice();
  const prv = new Int32Array(n), nxt = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    prv[i] = i - 1;
    nxt[i] = i + 1 < n ? i + 1 : -1;
  }
  const alive = new Uint8Array(n).fill(1);
  // A hand-made min-heap of [sum, left, right], ties by the smaller left index.
  const heap = [];
  const less = (a, b) => (a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1]);
  const push = (e) => {
    let i = heap.length;
    heap.push(e);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!less(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i;
        if (a < heap.length && less(heap[a], heap[m])) m = a;
        if (b < heap.length && less(heap[b], heap[m])) m = b;
        if (m === i) break;
        [heap[i], heap[m]] = [heap[m], heap[i]];
        i = m;
      }
    }
    return top;
  };
  for (let i = 0; i + 1 < n; i++) push([val[i] + val[i + 1], i, i + 1]);
  let total = 0, joins = 0;
  while (joins < n - 1) {
    const [s, l, r] = pop();
    if (!alive[l] || !alive[r] || nxt[l] !== r || val[l] + val[r] !== s) continue; // stale
    val[l] = s;
    alive[r] = 0;
    nxt[l] = nxt[r];
    if (nxt[r] !== -1) prv[nxt[r]] = l;
    total += s;
    joins++;
    if (prv[l] !== -1) push([val[prv[l]] + s, prv[l], l]);
    if (nxt[l] !== -1) push([s + val[nxt[l]], l, nxt[l]]);
  }
  return total;
}

const n = Number(data[0]);
const w = [];
for (let i = 0; i < n; i++) w.push(Number(data[1 + i]));
process.stdout.write(String(joinCost(w)) + "\n");
