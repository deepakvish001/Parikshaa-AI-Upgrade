const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries: array of [l, r, k], positions from 1. Return the array of answers.
function highestMarks(height, w, queries) {
  const n = height.length, cap = 22 * n + 5;
  const left = new Int32Array(cap), right = new Int32Array(cap), head = new Int32Array(cap), tail = new Int32Array(cap), inner = new Int32Array(cap);
  let used = 1, run = 0, total = 0;
  const node = (a, b, front, back, tents) => {
    left[used] = a;
    right[used] = b;
    head[used] = front;
    tail[used] = back;
    inner[used] = tents;
    return used++;
  };
  const build = (low, high) => {
    if (low === high) return node(0, 0, 0, 0, 0);
    const mid = (low + high) >> 1;
    const a = build(low, mid);
    const b = build(mid + 1, high);
    return node(a, b, 0, 0, 0);
  };
  const put = (old, low, high, at) => {
    if (low === high) return node(0, 0, 1, 1, 0);
    const mid = (low + high) >> 1;
    let a = left[old], b = right[old];
    if (at <= mid) a = put(a, low, mid, at);
    else b = put(b, mid + 1, high, at);
    const sizeA = mid - low + 1, sizeB = high - mid;
    let tents = inner[a] + inner[b];
    if (head[a] < sizeA && head[b] < sizeB) tents += Math.floor((tail[a] + head[b]) / w);
    return node(a, b, head[a] === sizeA ? sizeA + head[b] : head[a], tail[b] === sizeB ? sizeB + tail[a] : tail[b], tents);
  };
  const walk = (x, low, high, l, r) => {
    if (r < low || high < l) return;
    if (l <= low && high <= r) {
      const size = high - low + 1;
      if (head[x] === size) run += size;
      else {
        total += Math.floor((run + head[x]) / w) + inner[x];
        run = tail[x];
      }
      return;
    }
    const mid = (low + high) >> 1;
    walk(left[x], low, mid, l, r);
    walk(right[x], mid + 1, high, l, r);
  };
  let root = build(0, n - 1);
  const levels = [], roots = [];
  const order = [...height.keys()].sort((a, b) => height[b] - height[a]);
  for (let c = 0; c < n; c++) {
    const i = order[c];
    root = put(root, 0, n - 1, i);
    if (c + 1 === n || height[order[c + 1]] !== height[i]) {
      levels.push(height[i]);
      roots.push(root);
    }
  }
  return queries.map(([l, r, k]) => {
    if (k * w > r - l + 1) return -1;
    let first = 0, last = roots.length - 1;
    while (first < last) {
      const mid = (first + last) >> 1;
      run = 0;
      total = 0;
      walk(roots[mid], 0, n - 1, l - 1, r - 1);
      if (total + Math.floor(run / w) >= k) last = mid;
      else first = mid + 1;
    }
    return levels[first];
  });
}

const [n, w, q] = data;
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(n + 3 + 3 * i, n + 6 + 3 * i));
console.log(highestMarks(data.slice(3, n + 3), w, queries).join("\n"));
