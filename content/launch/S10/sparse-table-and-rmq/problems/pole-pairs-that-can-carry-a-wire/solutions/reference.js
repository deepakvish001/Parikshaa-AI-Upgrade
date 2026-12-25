const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs l < r with h[l] + h[r] >= the largest height in h[l..r].
function wirePairs(h) {
  const n = h.length;
  const blocks = [Float64Array.from(h)];
  for (let width = 1; width < n; width *= 2) {
    const row = blocks[blocks.length - 1].slice();
    for (let s = 0; s + width < n; s += 2 * width) row.subarray(s, Math.min(n, s + 2 * width)).sort();
    blocks.push(row);
  }
  const atLeast = (lo, hi, need) => {
    let found = 0;
    while (lo < hi) {
      let k = 31 - Math.clz32(hi - lo);
      if (lo !== 0) k = Math.min(k, 31 - Math.clz32(lo & -lo));
      let a = lo;
      let b = lo + (1 << k);
      while (a < b) {
        const mid = (a + b) >> 1;
        if (blocks[k][mid] < need) a = mid + 1;
        else b = mid;
      }
      found += lo + (1 << k) - a;
      lo += 1 << k;
    }
    return found;
  };
  const before = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && h[stack[stack.length - 1]] < h[i]) after[stack.pop()] = i;
    if (stack.length) before[i] = stack[stack.length - 1];
    stack.push(i);
  }
  let total = 0;
  for (let m = 0; m < n; m++) {
    const a = before[m];
    const b = after[m];
    const left = m - a - 1;
    const right = b - m - 1;
    total += left + right;
    if (left <= right) {
      for (let l = a + 1; l < m; l++) total += atLeast(m + 1, b, h[m] - h[l]);
    } else {
      for (let r = m + 1; r < b; r++) total += atLeast(a + 1, m, h[m] - h[r]);
    }
  }
  return total;
}

console.log(String(wirePairs(data.slice(1, 1 + data[0]))));
