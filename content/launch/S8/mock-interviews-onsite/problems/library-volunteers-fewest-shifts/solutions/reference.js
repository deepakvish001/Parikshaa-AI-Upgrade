const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// clashes: list of [x, y] with job numbers from 1. Return the fewest shifts.
function fewestShifts(hours, limit, clashes) {
  const n = hours.length, size = 1 << n;
  const bad = new Array(n).fill(0);
  const total = new Int32Array(size), best = new Int32Array(size), ok = new Uint8Array(size);
  for (const [x, y] of clashes) {
    bad[x - 1] |= 1 << (y - 1);
    bad[y - 1] |= 1 << (x - 1);
  }
  ok[0] = 1;
  for (let mask = 1; mask < size; mask++) {
    const low = 31 - Math.clz32(mask & -mask), rest = mask & (mask - 1);
    total[mask] = total[rest] + hours[low];
    ok[mask] = ok[rest] && total[mask] <= limit && !(bad[low] & rest) ? 1 : 0;
  }
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask, others = mask ^ low;
    let least = n;
    for (let sub = others; ; sub = (sub - 1) & others) {
      if (ok[sub | low] && best[others ^ sub] < least) least = best[others ^ sub];
      if (!sub) break;
    }
    best[mask] = least + 1;
  }
  return best[size - 1];
}

const [n, limit, m] = data;
const clashes = [];
for (let i = 0; i < m; i++) clashes.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestShifts(data.slice(3, 3 + n), limit, clashes));
