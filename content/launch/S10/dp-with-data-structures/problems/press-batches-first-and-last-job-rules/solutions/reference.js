const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] belong to job i (1-based, index 0 is unused). Return the count modulo 1000000007.
function countBatchings(n, a, b) {
  const mod = 1000000007;
  const tree = new Array(n + 2).fill(0);
  const ways = new Array(n + 1).fill(0);
  const waiting = Array.from({ length: n + 1 }, () => []);
  ways[0] = 1;
  if (a[1] <= n) waiting[a[1]].push(0);
  for (let i = 1; i <= n; i++) {
    for (const j of waiting[i])
      for (let k = j + 1; k <= n + 1; k += k & -k) tree[k] = (tree[k] + ways[j]) % mod;
    let total = 0;
    for (let k = i; k > 0; k &= k - 1) total += tree[k];
    for (let k = Math.max(0, i - b[i]); k > 0; k &= k - 1) total -= tree[k];
    ways[i] = ((total % mod) + mod) % mod;
    if (i < n && i + a[i + 1] <= n) waiting[i + a[i + 1]].push(i);
  }
  return ways[n];
}

const n = data[0];
const a = [0, ...data.slice(1, n + 1)];
const b = [0, ...data.slice(n + 1, 2 * n + 1)];
console.log(countBatchings(n, a, b));
