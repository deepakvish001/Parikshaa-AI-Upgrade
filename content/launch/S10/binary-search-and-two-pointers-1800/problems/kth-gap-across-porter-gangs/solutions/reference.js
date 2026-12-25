const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function closePairs(v, x) {
  let total = 0, j = 0;
  for (let i = 0; i < v.length; i++) {
    while (v[i] - v[j] > x) j++;
    total += i - j;
  }
  return total;
}
// a[i] is the strength and g[i] the gang of porter i. Return the k-th gap or -1.
function kthGap(n, k, a, g) {
  const order = a.map((x, i) => [x, g[i]]).sort((p, q) => p[0] - q[0]);
  const everyone = order.map((p) => p[0]);
  const gangs = new Map();
  for (const [x, gang] of order) {
    if (!gangs.has(gang)) gangs.set(gang, []);
    gangs.get(gang).push(x);
  }
  const lists = [...gangs.values()];
  let allowed = (n * (n - 1)) / 2;
  for (const v of lists) allowed -= (v.length * (v.length - 1)) / 2;
  if (k > allowed) return -1;
  let lo = 0, hi = everyone[n - 1] - everyone[0];
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let pairs = closePairs(everyone, mid);
    for (const v of lists) pairs -= closePairs(v, mid);
    if (pairs >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const n = data[0], k = data[1];
console.log(kthGap(n, k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n)));
