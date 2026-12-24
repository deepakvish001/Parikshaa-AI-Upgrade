const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the tokens in arrival order. Return the total steps.
function totalWalk(n, a) {
  const order = a.map((_, i) => i).sort((x, y) => a[x] - a[y]);
  const rank = new Int32Array(n);
  order.forEach((i, r) => (rank[i] = r));
  const before = new Int32Array(n);
  const after = new Int32Array(n);
  const low = new Int32Array(n);
  const high = new Int32Array(n);
  for (let r = 0; r < n; r++) {
    before[r] = r - 1;
    after[r] = r + 1;
  }
  for (let i = n - 1; i >= 0; i--) {
    const r = rank[i];
    low[i] = before[r];
    high[i] = after[r];
    if (low[i] >= 0) after[low[i]] = high[i];
    if (high[i] < n) before[high[i]] = low[i];
  }
  let size = 1;
  while (size < n) size *= 2;
  const far = n + 1;
  const seg = new Int32Array(2 * size).fill(far);
  const depth = new Int32Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const r = rank[i];
    depth[r] = Math.max(low[i] >= 0 ? depth[low[i]] : 0, high[i] < n ? depth[high[i]] : 0) + 1;
    for (let node = size + r; node && seg[node] > depth[r]; node >>= 1) seg[node] = depth[r];
    if (i === 0) continue;
    const last = rank[i - 1];
    let top = far;
    for (let left = size + Math.min(r, last), right = size + Math.max(r, last) + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) top = Math.min(top, seg[left++]);
      if (right & 1) top = Math.min(top, seg[--right]);
    }
    total += depth[r] + depth[last] - 2 * top;
  }
  return total;
}

console.log(totalWalk(data[0], data.slice(1)));
