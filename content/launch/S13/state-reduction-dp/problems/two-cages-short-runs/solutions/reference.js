const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// from and to are indexed 1..n. Return the smallest total travel.
function leastTravel(n, limit, p, q, from, to) {
  const spots = [...new Set(to.slice(1))].sort((x, y) => x - y);
  const size = spots.length;
  const upTo = (x) => {
    let lo = 0;
    let hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (spots[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const where = to.map((x) => upTo(x) - 1);
  const below = new Float64Array(2 * size).fill(Infinity);
  const above = new Float64Array(2 * size).fill(Infinity);
  const put = (t, at, x) => {
    at += size;
    t[at] = x;
    for (; at > 1; at >>= 1) t[at >> 1] = Math.min(t[at], t[at ^ 1]);
  };
  const least = (t, lo, hi) => {
    let best = Infinity;
    for (lo += size, hi += size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) best = Math.min(best, t[lo++]);
      if (hi & 1) best = Math.min(best, t[--hi]);
    }
    return best;
  };
  const newest = new Int32Array(size); // the latest run start that left a cage at this level
  const road = new Float64Array(n + 1);
  const value = new Float64Array(n + 1);
  for (let i = 2; i <= n; i++) road[i] = road[i - 1] + Math.abs(to[i - 1] - from[i]) + Math.abs(from[i] - to[i]);
  const load = Math.abs(from[1] - to[1]);
  const byA = Math.abs(p - from[1]) + load;
  const byB = Math.abs(q - from[1]) + load;
  let answer = n <= limit ? Math.min(byA, byB) + road[n] : Infinity;
  for (let i = 2; i <= n; i++) {
    let k = i - limit - 1;
    if (k >= 2 && newest[where[k - 1]] === k) {
      put(below, where[k - 1], Infinity);
      put(above, where[k - 1], Infinity);
    }
    k = i - 1;
    if (k >= 2) {
      const at = where[k - 1];
      newest[at] = k; // never worse than an older start at this level
      put(below, at, value[k] - spots[at]);
      put(above, at, value[k] + spots[at]);
    }
    const a = from[i];
    const cut = upTo(a);
    let best = Math.min(least(below, 0, cut) + a, least(above, cut, size) - a);
    if (i - 1 <= limit) best = Math.min(best, byA + Math.abs(q - a), byB + Math.abs(p - a));
    value[i] = best + road[i - 1] + Math.abs(a - to[i]) - road[i];
    if (n - i + 1 <= limit) answer = Math.min(answer, value[i] + road[n]);
  }
  return answer;
}

const [n, limit, p, q] = data;
const from = [0];
const to = [0];
for (let i = 0; i < n; i++) {
  from.push(data[4 + 2 * i]);
  to.push(data[5 + 2 * i]);
}
console.log(String(leastTravel(n, limit, p, q, from, to)));
