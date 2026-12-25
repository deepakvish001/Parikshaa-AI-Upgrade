const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Plate i passes your seat at d[i], d[i] + L, ... and takes e[i] seconds. Return the finish second.
function lastBite(L, d, e) {
  const n = d.length;
  const done = new Array(1 << n).fill(Infinity);
  done[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const now = done[mask];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      const end = now + ((d[i] - (now % L) + L) % L) + e[i];
      const bigger = mask | (1 << i);
      if (end < done[bigger]) done[bigger] = end;
    }
  }
  return done[(1 << n) - 1];
}

const n = data[0];
const d = [];
const e = [];
for (let i = 0; i < n; i++) {
  d.push(data[2 + 2 * i]);
  e.push(data[3 + 2 * i]);
}
console.log(String(lastBite(data[1], d, e)));
