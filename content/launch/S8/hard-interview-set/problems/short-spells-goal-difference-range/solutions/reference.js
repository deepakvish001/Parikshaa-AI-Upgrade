const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSpells(d, K, L, R) {
  const n = d.length;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + d[i];
  const values = Array.from(new Set(prefix)).sort((a, b) => a - b);
  const size = values.length;
  const tree = new Int32Array(size + 1);
  const firstAtLeast = (x) => {
    let lo = 0, hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const add = (x, by) => {
    for (let at = firstAtLeast(x) + 1; at <= size; at += at & -at) tree[at] += by;
  };
  const below = (at) => {
    let total = 0;
    for (; at > 0; at &= at - 1) total += tree[at];
    return total;
  };
  let answer = 0;
  add(0, 1);
  for (let j = 1; j <= n; j++) {
    if (j > K) add(prefix[j - K - 1], -1);
    answer += below(firstAtLeast(prefix[j] - L + 1)) - below(firstAtLeast(prefix[j] - R));
    add(prefix[j], 1);
  }
  return answer;
}

console.log(countSpells(data.slice(4), data[1], data[2], data[3]));
