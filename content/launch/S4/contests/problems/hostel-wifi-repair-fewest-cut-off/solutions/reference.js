const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// how many values of the sorted array are smaller than x
function smaller(a, x) {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
}

// Student i is online from minute l[i] to r[i]. Return [disturbed, start].
function quietWindow(n, T, d, l, r) {
  const starts = Int32Array.from(l).sort();
  const ends = Int32Array.from(r).sort();
  let best = n + 1;
  let at = 0;
  for (let i = -1; i < n; i++) {
    const s = i < 0 ? 0 : ends[i] + 1;
    if (s > T - d) break;
    const hit = n - smaller(ends, s) - (n - smaller(starts, s + d));
    if (hit < best) {
      best = hit;
      at = s;
    }
  }
  return [best, at];
}

const [n, T, d] = data;
const l = [];
const r = [];
for (let i = 0; i < n; i++) {
  l.push(data[3 + 2 * i]);
  r.push(data[4 + 2 * i]);
}
console.log(quietWindow(n, T, d, l, r).join(" "));
