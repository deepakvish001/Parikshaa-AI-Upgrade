const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestCart(n, T, w, p) {
  const best = new Float64Array(n + 1);
  const big = new Int32Array(n);
  const gone = new Uint8Array(n);
  const leastTime = (C) => {
    gone.fill(0);
    let front = 0, back = 0, low = 0, load = 0;
    const heap = [];
    const pop = () => {
      const last = heap.pop();
      if (!heap.length) return;
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    };
    for (let i = 0; i < n; i++) {
      while (back > front && p[big[back - 1]] <= p[i]) gone[big[--back]] = 1;
      if (back > front) {
        const item = [best[big[back - 1] + 1] + 2 * p[i], big[back - 1], i];
        let at = heap.length;
        heap.push(item);
        while (at && heap[(at - 1) >> 1][0] > item[0]) {
          heap[at] = heap[(at - 1) >> 1];
          at = (at - 1) >> 1;
        }
        heap[at] = item;
      }
      big[back++] = i;
      load += w[i];
      while (load > C) load -= w[low++];
      while (big[front] < low) front++;
      let value = best[low] + 2 * p[big[front]];
      while (heap.length) {
        if (heap[0][1] < low || gone[heap[0][2]]) pop();
        else {
          value = Math.min(value, heap[0][0]);
          break;
        }
      }
      best[i + 1] = value;
    }
    return best[n];
  };
  let low = 0, high = 0, farthest = 0;
  for (let i = 0; i < n; i++) {
    low = Math.max(low, w[i]);
    high += w[i];
    farthest = Math.max(farthest, p[i]);
  }
  if (2 * farthest > T) return -1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (leastTime(mid) <= T) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0], T = data[1];
const w = [], p = [];
for (let i = 0; i < n; i++) {
  w.push(data[2 + 2 * i]);
  p.push(data[3 + 2 * i]);
}
console.log(String(smallestCart(n, T, w, p)));
