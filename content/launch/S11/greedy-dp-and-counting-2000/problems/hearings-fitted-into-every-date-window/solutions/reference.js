const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalHearings(T, l, r) {
  const mod = 1000000007n;
  const items = l.map((a, i) => [a, r[i]]).sort((p, q) => q[0] - p[0]);
  const keys = [], chain = [];
  const n = items.length;
  let end = Infinity, total = 0n;
  for (let i = 0; i < n; ) {
    const start = items[i][0];
    if (chain.length) total = (total + BigInt(chain[chain.length - 1]) * BigInt(-keys[keys.length - 1] - start)) % mod;
    while (i < n && items[i][0] === start) end = Math.min(end, items[i++][1]);
    let lo = 0, hi = keys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] < -end) lo = mid + 1;
      else hi = mid;
    }
    const value = T - end + 1 + (lo > 0 ? chain[lo - 1] : 0);
    keys.push(-start);
    chain.push(value);
  }
  return Number((total + BigInt(chain[chain.length - 1]) * BigInt(-keys[keys.length - 1])) % mod);
}

const n = data[0], T = data[1];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(totalHearings(T, l, r));
