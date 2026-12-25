const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A min-heap of bend points: a key and its weight.
class Heap {
  constructor() {
    this.key = [];
    this.weight = [];
  }
  push(k, w) {
    const { key, weight } = this;
    let i = key.length;
    key.push(k);
    weight.push(w);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (key[p] <= k) break;
      key[i] = key[p];
      weight[i] = weight[p];
      i = p;
    }
    key[i] = k;
    weight[i] = w;
  }
  pop() {
    const { key, weight } = this;
    const top = [key[0], weight[0]];
    const k = key.pop(), w = weight.pop(), n = key.length;
    if (n === 0) return top;
    let i = 0;
    while (2 * i + 1 < n) {
      let j = 2 * i + 1;
      if (j + 1 < n && key[j + 1] < key[j]) j++;
      if (key[j] >= k) break;
      key[i] = key[j];
      weight[i] = weight[j];
      i = j;
    }
    key[i] = k;
    weight[i] = w;
    return top;
  }
}

// low[i] and high[i] belong to hives i + 1 and i + 2. Return the least cost or -1.
function frameMoves(n, now, low, high) {
  // a heap keeps (signed point - its shift, weight); the sign makes the inner bend the smallest
  const heap = [new Heap(), new Heap()], shift = [0, 0];
  // put weight w at c, then hand the innermost weight w to the other heap (at a tie, the new one)
  const lift = (side, c, w) => {
    const src = heap[side], dst = heap[1 - side], both = shift[0] + shift[1];
    let paid = 0, got = 0;
    c -= shift[side];
    while (got < w && src.key.length > 0 && src.key[0] < c) {
      const [key, have] = src.pop();
      const take = Math.min(have, w - got);
      got += take;
      paid += take * (c - key);
      dst.push(-key - both, take);
      if (have > take) src.push(key, have - take);
    }
    if (got > 0) src.push(c, got);
    if (got < w) dst.push(-c - both, w - got);
    return paid;
  };
  let total = 0, first = 0, last = 1e18; // possible frames in this hive: first..last
  let up = 0; // the heap that now holds the bends of the rising part
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      const from = Math.max(0, low[i - 1] - last);
      last = high[i - 1] - first;
      first = from;
      if (first > last) return -1;
      up = 1 - up;
      shift[up] += high[i - 1];
      shift[1 - up] -= low[i - 1];
    }
    total += lift(up, 0, 4 * n);
    total += lift(up, now[i], 1);
    total += lift(1 - up, -now[i], 1);
  }
  return total;
}

const n = data[0];
console.log(String(frameMoves(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n), data.slice(2 * n))));
