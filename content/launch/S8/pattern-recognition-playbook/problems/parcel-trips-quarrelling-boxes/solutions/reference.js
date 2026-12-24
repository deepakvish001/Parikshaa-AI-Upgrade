const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestTrips(W, w, x, y) {
  const n = w.length;
  const hate = new Array(n).fill(0);
  for (let i = 0; i < x.length; i++) {
    hate[x[i] - 1] |= 1 << (y[i] - 1);
    hate[y[i] - 1] |= 1 << (x[i] - 1);
  }
  const size = 1 << n;
  const total = new Array(size).fill(0);
  const good = new Array(size).fill(true);
  for (let mask = 1; mask < size; mask++) {
    const i = 31 - Math.clz32(mask & -mask), rest = mask & (mask - 1);
    total[mask] = total[rest] + w[i];
    good[mask] = good[rest] && !(hate[i] & rest) && total[mask] <= W;
  }
  const best = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask, others = mask ^ low;
    let trips = n;
    for (let sub = others; ; sub = (sub - 1) & others) {
      if (good[sub | low]) trips = Math.min(trips, best[others ^ sub] + 1);
      if (sub === 0) break;
    }
    best[mask] = trips;
  }
  return best[size - 1];
}

const [n, W, k] = data;
const pairs = data.slice(3 + n);
const x = pairs.filter((_, i) => i % 2 === 0), y = pairs.filter((_, i) => i % 2 === 1);
console.log(String(fewestTrips(W, data.slice(3, 3 + n), x, y)));
