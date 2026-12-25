const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// desks[i] = [t, d]. Return the smallest number of minutes for m parcels.
function fastestPacking(p, m, desks) {
  let low = 1;
  let high = Infinity;
  for (const [t, d] of desks) high = Math.min(high, t * m + (d * m * (m - 1)) / 2);
  const counts = new Int32Array(desks.length);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < desks.length; i++) {
      const [t, d] = desks[i];
      let a = 0;
      let b = m;
      while (a < b) {
        const x = (a + b + 1) >> 1;
        if (x * t + (d * x * (x - 1)) / 2 <= mid) a = x;
        else b = x - 1;
      }
      counts[i] = a;
    }
    counts.sort();
    let total = 0;
    for (let i = 0; i < p; i++) total += counts[desks.length - 1 - i];
    if (total >= m) high = mid;
    else low = mid + 1;
  }
  return low;
}
const [n, p, m] = data;
const desks = [];
for (let i = 0; i < n; i++) desks.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(fastestPacking(p, m, desks)));
