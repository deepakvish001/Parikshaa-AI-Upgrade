const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A min-heap in a typed array.
class Heap {
  constructor(room) {
    this.v = new Float64Array(room);
    this.n = 0;
  }
  push(x) {
    const v = this.v;
    let i = this.n++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (v[p] <= x) break;
      v[i] = v[p];
      i = p;
    }
    v[i] = x;
  }
  pop() {
    const v = this.v;
    const top = v[0], n = --this.n, x = v[n];
    let i = 0;
    while (2 * i + 1 < n) {
      let j = 2 * i + 1;
      if (j + 1 < n && v[j + 1] < v[j]) j++;
      if (v[j] >= x) break;
      v[i] = v[j];
      i = j;
    }
    v[i] = x;
    return top;
  }
}

// height[i] and gap[i] belong to slab i + 1, for i = 0..n-1. Return the least cost.
function ringCost(n, height, gap) {
  const left = new Heap(2 * n + 5), right = new Heap(2 * n + 5);
  // left holds -(point + off), right holds point - off
  const costAt = (v) => {
    left.v.fill(-v, 0, n + 1);
    right.v.fill(v, 0, n + 1);
    left.n = right.n = n + 1;
    let off = 0, total = Math.abs(v - height[0]);
    for (let i = 1; i < n; i++) {
      off += gap[i - 1];
      const a = height[i];
      left.push(-(a + off));
      const top = -left.pop() - off;
      right.push(top - off);
      right.push(a - off);
      const low = right.pop() + off;
      left.push(-(low + off));
      total += top - low;
    }
    off += gap[n - 1];
    for (let i = 0; i < left.n; i++) total += Math.max(0, -left.v[i] - off - v);
    for (let i = 0; i < right.n; i++) total += Math.max(0, v - right.v[i] - off);
    return total;
  };
  let lo = Math.min(...height), hi = Math.max(...height);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (costAt(mid) <= costAt(mid + 1)) hi = mid;
    else lo = mid + 1;
  }
  return costAt(lo);
}

const n = data[0];
console.log(String(ringCost(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1))));
