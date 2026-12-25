const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function releaseDay(n, cap, hours, before) {
  const need = new Array(n).fill(0);
  for (const [a, b] of before) need[b - 1] |= 1 << (a - 1);
  const days = new Int32Array(1 << n).fill(1000000000);
  const spent = new Float64Array(1 << n);
  days[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const day = days[mask];
    const used = spent[mask];
    if (day === 1000000000) continue;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1 || (need[i] & mask) !== need[i]) continue;
      let d = day;
      let u = used + hours[i];
      if (u > cap[day % 7]) {
        d = day + 1;
        while (cap[d % 7] < hours[i]) d++;
        u = hours[i];
      }
      const next = mask | (1 << i);
      if (d < days[next] || (d === days[next] && u < spent[next])) {
        days[next] = d;
        spent[next] = u;
      }
    }
  }
  return days[(1 << n) - 1] + 1;
}

const n = data[0];
const m = data[1];
const before = [];
for (let j = 0; j < m; j++) before.push([data[9 + n + 2 * j], data[10 + n + 2 * j]]);
console.log(String(releaseDay(n, data.slice(2, 9), data.slice(9, 9 + n), before)));
