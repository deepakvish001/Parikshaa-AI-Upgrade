const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d and c have n values. Return the largest total of coins.
function maxCoins(n, L, H, G, d, c) {
  const keys = [...new Set(d)].sort((a, b) => a - b);
  const bound = (x) => {
    let lo = 0;
    let hi = keys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let size = 1;
  while (size < keys.length) size *= 2;
  const tree = new Array(2 * size).fill(0);
  const best = new Array(n).fill(0);
  let answer = 0;
  for (let i = 0; i < n; i++) {
    const j = i - G - 1;
    if (j >= 0) {
      for (let node = bound(d[j]) + size; node && tree[node] < best[j]; node >>= 1) tree[node] = best[j];
    }
    let lo = bound(d[i] - H) + size;
    let hi = bound(d[i] - L + 1) + size;
    let top = 0;
    for (; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) top = Math.max(top, tree[lo++]);
      if (hi & 1) top = Math.max(top, tree[--hi]);
    }
    best[i] = top + c[i];
    answer = Math.max(answer, best[i]);
  }
  return answer;
}

const [n, L, H, G] = data;
const d = [];
const c = [];
for (let i = 0; i < n; i++) {
  d.push(data[4 + 2 * i]);
  c.push(data[5 + 2 * i]);
}
console.log(String(maxCoins(n, L, H, G, d, c)));
