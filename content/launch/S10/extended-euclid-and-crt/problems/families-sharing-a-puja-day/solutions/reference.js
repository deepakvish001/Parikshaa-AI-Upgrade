const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
// Return the number of pairs that share at least one day.
function clashingPairs(n, period, start) {
  const count = new Map();
  for (let i = 0; i < n; i++) {
    if (!count.has(period[i])) count.set(period[i], new Array(period[i]).fill(0));
    count.get(period[i])[start[i]]++;
  }
  const used = [...count.keys()].sort((x, y) => x - y);
  const by = new Map();
  let total = 0;
  for (const p of used) {
    const row = count.get(p);
    for (const c of row) total += (c * (c - 1)) / 2;
    for (let g = 1; g <= p; g++) {
      if (p % g) continue;
      const sums = new Array(g).fill(0);
      for (let s = 0; s < p; s++) sums[s % g] += row[s];
      by.set(p * 1000 + g, sums);
    }
  }
  for (let i = 0; i < used.length; i++) {
    for (let j = i + 1; j < used.length; j++) {
      const g = gcdOf(used[i], used[j]);
      const x = by.get(used[i] * 1000 + g), y = by.get(used[j] * 1000 + g);
      for (let r = 0; r < g; r++) total += x[r] * y[r];
    }
  }
  return total;
}

const n = data[0];
const period = [], start = [];
for (let i = 0; i < n; i++) {
  period.push(data[2 * i + 1]);
  start.push(data[2 * i + 2]);
}
console.log(String(clashingPairs(n, period, start)));
