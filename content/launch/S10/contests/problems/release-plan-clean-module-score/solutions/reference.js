const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest score.
function bestScore(n, k, p, a) {
  let size = 1;
  while (size <= n) size *= 2;
  const top = new Array(2 * size).fill(-Infinity);
  const add = new Array(2 * size).fill(0);
  const pull = (v) => {
    for (v >>= 1; v; v >>= 1) top[v] = Math.max(top[2 * v], top[2 * v + 1]) + add[v];
  };
  const update = (left, right, delta) => {
    if (left >= right) return;
    left += size;
    right += size;
    const first = left, final = right - 1;
    for (; left < right; left >>= 1, right >>= 1) {
      if (left & 1) {
        top[left] += delta;
        add[left] += delta;
        left++;
      }
      if (right & 1) {
        --right;
        top[right] += delta;
        add[right] += delta;
      }
    }
    pull(first);
    pull(final);
  };
  const query = (left, right) => {
    left += size;
    right += size;
    let x = left, y = right - 1;
    let head = -Infinity, tail = -Infinity;
    while (x) {
      if (left < right) {
        if (left & 1) head = Math.max(head, top[left++]);
        if (right & 1) tail = Math.max(tail, top[--right]);
        left >>= 1;
        right >>= 1;
      }
      x >>= 1;
      y >>= 1;
      head += add[x] || 0;
      tail += add[y] || 0;
    }
    return Math.max(head, tail);
  };
  top[size] = 0;
  pull(size);
  const last = new Map(), before = new Map();
  let score = 0;
  for (let i = 1; i <= n; i++) {
    const v = a[i - 1];
    const r = last.get(v) || 0;
    const q = before.get(v) || 0;
    update(r, i, 1);
    update(q, r, -1);
    before.set(v, r);
    last.set(v, i);
    score = query(Math.max(0, i - k), i) - p;
    top[size + i] = score;
    pull(size + i);
  }
  return score;
}

console.log(String(bestScore(data[0], data[1], data[2], data.slice(3))));
