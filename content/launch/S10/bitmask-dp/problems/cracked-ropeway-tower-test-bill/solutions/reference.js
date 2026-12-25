const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i]: record of tower i + 1; tests: pairs [price, list of towers 1..n].
function cheapestSearch(w, tests) {
  const size = 1 << w.length;
  const lists = tests.map(([price, towers]) => {
    let mask = 0;
    for (const t of towers) mask |= 1 << (t - 1);
    return [price, mask];
  });
  const weight = new Array(size).fill(0);
  const best = new Array(size).fill(Infinity);
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask;
    weight[mask] = weight[mask ^ low] + w[31 - Math.clz32(low)];
    if (mask === low) {
      best[mask] = 0;
      continue;
    }
    let value = Infinity;
    for (const [price, listed] of lists) {
      const yes = mask & listed;
      if (yes === 0 || yes === mask) continue;
      const total = price * weight[mask] + best[yes] + best[mask ^ yes];
      if (total < value) value = total;
    }
    best[mask] = value;
  }
  return best[size - 1] < Infinity ? best[size - 1] : -1;
}

const n = data[0];
const m = data[1];
const w = data.slice(2, 2 + n);
let at = 2 + n;
const tests = [];
for (let j = 0; j < m; j++) {
  const price = data[at];
  const s = data[at + 1];
  tests.push([price, data.slice(at + 2, at + 2 + s)]);
  at += 2 + s;
}
console.log(String(cheapestSearch(w, tests)));
