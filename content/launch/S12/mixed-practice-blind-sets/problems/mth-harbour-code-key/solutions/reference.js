const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the m-th smallest key with at most k falls, or -1.
function mthKey(a, k, m) {
  const n = a.length;
  const cost = [];
  for (let h = 0; h < 30; h++) cost.push([0, 0]);
  for (let i = 0; i + 1 < n; i++) {
    if (a[i] === a[i + 1]) continue;
    const h = 31 - Math.clz32(a[i] ^ a[i + 1]);
    cost[h][a[i] > a[i + 1] ? 0 : 1]++;
  }
  k = Math.min(k, n - 1);
  const ways = [new Array(k + 1).fill(1)];
  for (const [c0, c1] of cost) {
    const below = ways[ways.length - 1];
    const row = new Array(k + 1).fill(0);
    for (let s = 0; s <= k; s++) {
      if (s >= c0) row[s] += below[s - c0];
      if (s >= c1) row[s] += below[s - c1];
    }
    ways.push(row);
  }
  if (ways[30][k] < m) return -1;
  let x = 0;
  for (let h = 29; h >= 0; h--) {
    const [c0, c1] = cost[h];
    const zero = k >= c0 ? ways[h][k - c0] : 0;
    if (m > zero) {
      m -= zero;
      k -= c1;
      x |= 1 << h;
    } else {
      k -= c0;
    }
  }
  return x;
}

console.log(String(mthKey(data.slice(3), data[1], data[2])));
