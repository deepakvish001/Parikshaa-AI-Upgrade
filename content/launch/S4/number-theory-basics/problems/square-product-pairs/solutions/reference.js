const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let mx = 1;
for (const v of a) if (v > mx) mx = v;
const spf = new Int32Array(mx + 1);   // smallest prime factor
for (let i = 2; i <= mx; i++) {
  if (spf[i]) continue;
  for (let j = i; j <= mx; j += i) if (!spf[j]) spf[j] = i;
}
const cnt = new Int32Array(mx + 1);
// at most about 5 * 10^9 pairs: far below 2^53, so a Number is exact
let pairs = 0;
for (const x of a) {
  let core = 1, y = x;
  while (y > 1) {
    const p = spf[y];
    let e = 0;
    while (y % p === 0) {
      y /= p;
      e++;
    }
    if (e % 2 === 1) core *= p;
  }
  pairs += cnt[core];
  cnt[core]++;
}
process.stdout.write(pairs + "\n");
