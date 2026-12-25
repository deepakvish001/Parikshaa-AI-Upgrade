const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] sacks for truck i, which leaves at minute d[i]. Return the size or -1.
function smallestBasket(n, k, w, d) {
  const order = w.map((sacks, i) => [d[i], sacks]).sort((p, q) => p[0] - q[0]);
  const heap = new Int32Array(n);
  const fullTrucks = (x) => {
    let size = 0, clock = 0;
    for (const [leaves, sacks] of order) {
      const trips = Math.floor((sacks - 1) / x) + 1;
      clock += trips;
      let i = size++;
      while (i > 0 && heap[(i - 1) >> 1] < trips) {
        heap[i] = heap[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      heap[i] = trips;
      if (clock > leaves) {
        clock -= heap[0];
        const last = heap[--size];
        let at = 0;
        while (2 * at + 1 < size) {
          let child = 2 * at + 1;
          if (child + 1 < size && heap[child + 1] > heap[child]) child++;
          if (heap[child] <= last) break;
          heap[at] = heap[child];
          at = child;
        }
        heap[at] = last;
      }
    }
    return size;
  };
  let lo = 1, hi = w.reduce((top, x) => Math.max(top, x), 1);
  if (fullTrucks(hi) < k) return -1;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (fullTrucks(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const n = data[0], k = data[1];
const w = [], d = [];
for (let i = 0; i < n; i++) {
  w.push(data[2 + 2 * i]);
  d.push(data[3 + 2 * i]);
}
console.log(smallestBasket(n, k, w, d));
