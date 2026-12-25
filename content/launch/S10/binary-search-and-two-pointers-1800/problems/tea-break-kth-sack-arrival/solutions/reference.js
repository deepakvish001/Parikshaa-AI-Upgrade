const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function arrived(t, a, s, r) {
  const cycle = s * a + r;
  return Math.floor(t / cycle) * s + Math.min(s, Math.floor((t % cycle) / a));
}
// a, s, r hold n numbers. Return [minute, porter], porters counted from 1.
function kthSack(n, k, a, s, r) {
  let lo = 1, hi = Infinity;
  for (let i = 0; i < n; i++) hi = Math.min(hi, k * a[i] + Math.floor((k - 1) / s[i]) * r[i]);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let total = 0;
    for (let i = 0; i < n && total < k; i++) total += arrived(mid, a[i], s[i], r[i]);
    if (total >= k) hi = mid;
    else lo = mid + 1;
  }
  let need = k;
  for (let i = 0; i < n; i++) need -= arrived(lo - 1, a[i], s[i], r[i]);
  for (let i = 0; i < n; i++) {
    if (arrived(lo, a[i], s[i], r[i]) > arrived(lo - 1, a[i], s[i], r[i])) {
      need--;
      if (need === 0) return [lo, i + 1];
    }
  }
  return [lo, 0];
}

const n = data[0], k = data[1];
const a = [], s = [], r = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 3 * i]);
  s.push(data[3 + 3 * i]);
  r.push(data[4 + 3 * i]);
}
console.log(kthSack(n, k, a, s, r).join(" "));
