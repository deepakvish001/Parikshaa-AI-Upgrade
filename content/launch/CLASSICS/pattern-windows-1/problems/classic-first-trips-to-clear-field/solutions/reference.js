const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[i] is the bundles of row i (0-based). Each trip is [l, r, v] with 1-based l, r. Return k or -1.
function fewestTrips(h, trips) {
  const n = h.length;
  const diff = new Array(n + 1).fill(0);
  let cur = 0;
  let k = 0;
  for (let i = 0; i < n; i++) {
    cur += diff[i];
    while (cur < h[i]) {
      if (k === trips.length) return -1;
      const [l, r, v] = trips[k];
      k++;
      if (r > i) {
        diff[Math.max(l - 1, i)] += v;
        diff[r] -= v;
        if (l - 1 <= i) cur += v;
      }
    }
  }
  return k;
}

const n = data[0];
const q = data[1];
const h = data.slice(2, 2 + n);
const trips = [];
for (let j = 0; j < q; j++) trips.push(data.slice(2 + n + 3 * j, 5 + n + 3 * j));
console.log(fewestTrips(h, trips));
