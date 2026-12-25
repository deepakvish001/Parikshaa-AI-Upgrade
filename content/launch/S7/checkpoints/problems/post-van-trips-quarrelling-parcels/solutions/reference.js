const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds parcel numbers from 1.
function fewestTrips(cap, weight, pairs) {
  const n = weight.length;
  const enemy = new Array(n).fill(0);
  for (const [u, v] of pairs) {
    enemy[u - 1] |= 1 << (v - 1);
    enemy[v - 1] |= 1 << (u - 1);
  }
  const size = 1 << n;
  const ok = new Array(size).fill(true);
  const load = new Array(size).fill(0);
  for (let mask = 1; mask < size; mask++) {
    const low = 31 - Math.clz32(mask & -mask), rest = mask & (mask - 1);
    load[mask] = load[rest] + weight[low];
    ok[mask] = ok[rest] && load[mask] <= cap && !(enemy[low] & rest);
  }
  const best = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask, rest = mask ^ low;
    let sub = rest, top = n;
    while (true) {
      if (ok[sub | low] && best[rest ^ sub] + 1 < top) top = best[rest ^ sub] + 1;
      if (!sub) break;
      sub = (sub - 1) & rest;
    }
    best[mask] = top;
  }
  return best[size - 1];
}

const [n, m, cap] = data;
const weight = data.slice(3, 3 + n), pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestTrips(cap, weight, pairs));
