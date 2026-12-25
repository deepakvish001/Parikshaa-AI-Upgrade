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

// post[i] is the post of day i + 1, for i = 0..n-1. Return the least total cost.
function porterCost(n, step, post) {
  // left holds (-point - off, weight), right holds (point - off, weight)
  const left = new Heap(), right = new Heap();
  left.push(0, 1e9);
  right.push(0, 1e9);
  let off = 0, total = 0; // total is 2 * step times the cost
  // put weight w at c, then hand the outermost weight w to the other heap
  const lift = (src, dst, c, w) => {
    c -= off;
    src.push(c, w);
    while (w > 0) {
      const [key, have] = src.pop();
      const take = Math.min(have, w);
      w -= take;
      total += take * (c - key);
      dst.push(-key - 2 * off, take);
      if (have > take) src.push(key, have - take);
    }
  };
  const wide = 2 * step;
  for (let day = 1; day <= n; day++) {
    off += step;
    const a = post[day - 1];
    const lo = a - ((((a - (day % 2) * step) % wide) + wide) % wide), hi = lo + wide;
    lift(left, right, -lo, hi - a);
    lift(right, left, lo, hi - a);
    lift(left, right, -hi, a - lo);
    lift(right, left, hi, a - lo);
  }
  return total / wide;
}

console.log(String(porterCost(data[0], data[1], data.slice(2))));
