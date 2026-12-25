const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Robot i: a[i] minutes a parcel, rests r[i] after every k[i] parcels. Return the smallest minutes.
function fastestFinish(n, s, m, a, k, r) {
  let low = 1, high = m * a[0] + Math.floor((m - 1) / k[0]) * r[0];
  const made = new Float64Array(n);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < n; i++) {
      const block = k[i] * a[i] + r[i];
      const count = Math.floor(mid / block) * k[i] + Math.min(k[i], Math.floor((mid % block) / a[i]));
      made[i] = Math.min(count, m);
    }
    made.sort();
    let total = 0;
    for (let i = n - s; i < n; i++) total += made[i];
    if (total >= m) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, s, m] = data;
const a = [], k = [], r = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 + 3 * i]);
  k.push(data[4 + 3 * i]);
  r.push(data[5 + 3 * i]);
}
console.log(String(fastestFinish(n, s, m, a, k, r)));
