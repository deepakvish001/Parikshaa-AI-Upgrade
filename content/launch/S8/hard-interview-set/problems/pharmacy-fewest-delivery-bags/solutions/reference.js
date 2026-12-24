const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestBags(weight, cap, pairs) {
  const n = weight.length, full = 1 << n;
  const enemy = new Array(n).fill(0), best = new Int32Array(full);
  for (const [a, b] of pairs) {
    enemy[a - 1] |= 1 << (b - 1);
    enemy[b - 1] |= 1 << (a - 1);
  }
  const total = new Float64Array(full), fits = new Uint8Array(full);
  fits[0] = 1;
  for (let s = 1; s < full; s++) {
    const low = 31 - Math.clz32(s & -s), rest = s & (s - 1);
    total[s] = total[rest] + weight[low];
    fits[s] = fits[rest] && total[s] <= cap && !(enemy[low] & rest) ? 1 : 0;
  }
  for (let s = 1; s < full; s++) {
    const low = s & -s, rest = s ^ low;
    let found = n;
    for (let sub = rest; ; sub = (sub - 1) & rest) {
      if (fits[sub | low]) found = Math.min(found, best[rest ^ sub] + 1);
      if (!sub) break;
    }
    best[s] = found;
  }
  return best[full - 1];
}

const [n, m, cap] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestBags(data.slice(3, 3 + n), cap, pairs));
