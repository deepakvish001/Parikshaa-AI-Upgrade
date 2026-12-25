const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The car at station i (0-indexed) stops every s[i] stations, at most m[i] times. Return the trips to n - 1.
function countTrips(n, s, m) {
  const MOD = 1000000007;
  const LIMIT = 80;
  const diff = [];
  for (let step = 0; step <= LIMIT; step++) diff.push(new Int32Array(n));
  const direct = new Int32Array(n);
  const ways = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    let total = direct[i] + (i === 0 ? 1 : 0);
    for (let step = 1; step <= LIMIT; step++) {
      const row = diff[step];
      if (step <= i) row[i] = (row[i] + row[i - step]) % MOD;
      total += row[i];
    }
    ways[i] = total % MOD;
    if (i === n - 1) break;
    const step = s[i];
    const last = Math.min(m[i], Math.floor((n - 1 - i) / step));
    if (last === 0) continue;
    if (step <= LIMIT) {
      const row = diff[step];
      row[i + step] = (row[i + step] + ways[i]) % MOD;
      const end = i + (last + 1) * step;
      if (end < n) row[end] = (row[end] - ways[i] + MOD) % MOD;
    } else {
      for (let t = 1; t <= last; t++) {
        const at = i + t * step;
        direct[at] = (direct[at] + ways[i]) % MOD;
      }
    }
  }
  return ways[n - 1];
}

const n = data[0];
const s = [], m = [];
for (let i = 0; i < n - 1; i++) {
  s.push(data[1 + 2 * i]);
  m.push(data[2 + 2 * i]);
}
console.log(String(countTrips(n, s, m)));
