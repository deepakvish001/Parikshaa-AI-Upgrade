const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// records holds [a, b, x]: shop a paid x for shop b. Return the fewest payments.
function fewestPayments(n, records) {
  const balance = new Array(n + 1).fill(0);
  for (const [a, b, x] of records) {
    balance[a] += x;
    balance[b] -= x;
  }
  const openShops = balance.filter((v) => v !== 0);
  const k = openShops.length;
  const total = new Float64Array(1 << k);
  const groups = new Int32Array(1 << k);
  for (let mask = 1; mask < 1 << k; mask++) {
    const low = mask & -mask;
    total[mask] = total[mask ^ low] + openShops[31 - Math.clz32(low)];
    let top = 0;
    for (let rest = mask; rest; rest &= rest - 1) top = Math.max(top, groups[mask ^ (rest & -rest)]);
    groups[mask] = top + (total[mask] === 0 ? 1 : 0);
  }
  return k - groups[(1 << k) - 1];
}

const n = data[0];
const records = [];
for (let i = 0; i < data[1]; i++) records.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(fewestPayments(n, records));
