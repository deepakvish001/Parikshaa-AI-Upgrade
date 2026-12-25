const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function enough(t, size, k, lamps) {
  const width = 2 * t + 1;
  let litTo = 0, reach = 0, used = 0;
  for (const [cell, start] of lamps) {
    const r = t - start;
    if (r < 0) continue;
    const a = cell - r;
    if (a > litTo + 1) {
      const first = Math.max(litTo, reach) + 1;
      if (first < a) {
        const need = Math.ceil((a - first) / width);
        used += need;
        reach = first + need * width - 1;
      }
    }
    litTo = Math.max(litTo, cell + r);
  }
  const first = Math.max(litTo, reach) + 1;
  if (first <= size) used += Math.ceil((size - first + 1) / width);
  return used <= k;
}
// Lamp i is in cell x[i] and starts at minute s[i]. Return the first fully lit minute.
function firstBrightMinute(size, k, x, s) {
  const lamps = x.map((v, i) => [v, s[i]]).sort((p, q) => p[0] + p[1] - q[0] - q[1]);
  let least = s[0];
  for (const v of s) least = Math.min(least, v);
  let lo = 0, hi = least + size;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(mid, size, k, lamps)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const [size, n, k] = data;
const x = [], s = [];
for (let i = 0; i < n; i++) {
  x.push(data[3 + 2 * i]);
  s.push(data[4 + 2 * i]);
}
console.log(String(firstBrightMinute(size, k, x, s)));
