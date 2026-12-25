const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function enough(t, n, x, w) {
  let left = 0;
  let here = x[0];
  for (let j = 0; j < n; j++) {
    const room = w[j] * t - left;
    if (room < 0) return false;
    const used = Math.min(room, here);
    left = here - used;
    here = j + 1 < n ? x[j + 1] - Math.min(room - used, x[j + 1]) : 0;
  }
  return left === 0;
}

function leastMinutes(n, x, w) {
  let lo = 0;
  let hi = x.reduce((a, b) => a + b, 0);
  if (!enough(hi, n, x, w)) return -1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(mid, n, x, w)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const n = data[0];
console.log(String(leastMinutes(n, data.slice(1, 1 + n), data.slice(1 + n))));
