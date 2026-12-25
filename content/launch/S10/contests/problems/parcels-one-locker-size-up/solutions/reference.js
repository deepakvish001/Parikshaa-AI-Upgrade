const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxStored(k, parcels, lockers) {
  let stored = 0;
  let waiting = 0;
  for (let i = 0; i < k; i++) {
    const old = Math.min(waiting, lockers[i]);
    const own = Math.min(parcels[i], lockers[i] - old);
    stored += old + own;
    waiting = parcels[i] - own;
  }
  return stored;
}

const k = data[0];
console.log(String(maxStored(k, data.slice(1, 1 + k), data.slice(1 + k, 1 + 2 * k))));
