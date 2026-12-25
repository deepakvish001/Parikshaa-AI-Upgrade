const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest hour by which all parcels can be delivered, or -1.
function earliestHour(m, s, a, p) {
  const need = new Float64Array(1 << m);
  const trips = new Float64Array(1 << m);
  for (const mask of p) {
    if (mask === 0) return -1;
    need[mask]++;
  }
  for (let j = 0; j < m; j++)
    for (let group = 0; group < 1 << m; group++) if ((group >> j) & 1) need[group] += need[group ^ (1 << j)];
  let low = 0;
  let high = Math.max(...a) + p.length * Math.max(...s);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let j = 0; j < m; j++) {
      const own = mid > a[j] ? Math.floor((mid - a[j]) / s[j]) : 0;
      for (let group = 0; group < 1 << j; group++) trips[group | (1 << j)] = trips[group] + own;
    }
    let fits = true;
    for (let group = 0; group < 1 << m && fits; group++) fits = trips[group] >= need[group];
    if (fits) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const m = data[1];
const s = [];
const a = [];
for (let j = 0; j < m; j++) {
  s.push(data[2 + 2 * j]);
  a.push(data[3 + 2 * j]);
}
console.log(String(earliestHour(m, s, a, data.slice(2 + 2 * m, 2 + 2 * m + n))));
