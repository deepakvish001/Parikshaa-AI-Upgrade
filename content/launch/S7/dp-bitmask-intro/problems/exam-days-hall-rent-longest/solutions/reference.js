const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastRent(length, clash, h) {
  const n = length.length, size = 1 << n;
  const rent = new Int32Array(size), dp = new Int32Array(size);
  const fine = new Uint8Array(size), ones = new Uint8Array(size);
  fine[0] = 1;
  for (let s = 1; s < size; s++) {
    const i = 31 - Math.clz32(s & -s), rest = s & (s - 1);
    ones[s] = ones[rest] + 1;
    rent[s] = Math.max(rent[rest], length[i]);
    fine[s] = fine[rest] && !(clash[i] & rest) && ones[s] <= h ? 1 : 0;
  }
  for (let mask = 1; mask < size; mask++) {
    const low = mask & -mask, others = mask ^ low;
    let best = 1000000000;
    for (let sub = others; ; sub = (sub - 1) & others) {
      const day = sub | low;
      if (fine[day] && dp[mask ^ day] + rent[day] < best) best = dp[mask ^ day] + rent[day];
      if (!sub) break;
    }
    dp[mask] = best;
  }
  return dp[size - 1];
}

const n = d[0], m = d[1], h = d[2];
const length = d.slice(3, 3 + n);
const clash = new Array(n).fill(0);
for (let i = 0, at = 3 + n; i < m; i++, at += 2) {
  const a = d[at] - 1, b = d[at + 1] - 1;
  clash[a] |= 1 << b;
  clash[b] |= 1 << a;
}
console.log(leastRent(length, clash, h));
