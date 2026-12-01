const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Times stay near 10^9 and the total wait below about 2.5 * 10^12: plain numbers are exact.
function runOrder(a, d, p) {
  const n = a.length;
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((x, y) => (a[x] !== a[y] ? a[x] - a[y] : x - y));
  // first(i, j): does job i run before job j? Higher priority, then earlier arrival, then smaller id.
  const first = (i, j) => (p[i] !== p[j] ? p[i] > p[j] : a[i] !== a[j] ? a[i] < a[j] : i < j);
  const heap = [];
  const push = (x) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const q = (i - 1) >> 1;
      if (!first(heap[i], heap[q])) break;
      [heap[i], heap[q]] = [heap[q], heap[i]];
      i = q;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < heap.length && first(heap[l], heap[best])) best = l;
        if (r < heap.length && first(heap[r], heap[best])) best = r;
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  };
  let t = 0, ptr = 0, wait = 0;
  const done = [];
  while (done.length < n) {
    if (heap.length === 0 && a[order[ptr]] > t) t = a[order[ptr]]; // idle until the next arrival
    while (ptr < n && a[order[ptr]] <= t) push(order[ptr++]);
    const i = pop();
    wait += t - a[i];
    t += d[i];
    done.push(i + 1);
  }
  return [done, wait];
}

const n = data[0];
const a = [], d = [], p = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 3 * i]);
  d.push(data[2 + 3 * i]);
  p.push(data[3 + 3 * i]);
}
const [done, wait] = runOrder(a, d, p);
process.stdout.write(done.join(" ") + "\n" + String(wait) + "\n");
