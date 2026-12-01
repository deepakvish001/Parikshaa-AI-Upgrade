// The answer is at most C(300, 3) = 4,455,100, far below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = data[1];
const a = data.slice(2, 2 + n);
const MAXP = 1000;
const cnt = new Array(MAXP + 1).fill(0);
let total = 0;
for (let j = 0; j < n; j++) {
  for (let k = j + 1; k < n; k++) {
    const need = t - a[j] - a[k];
    if (need >= 0 && need <= MAXP) total += cnt[need];
  }
  cnt[a[j]]++;
}
process.stdout.write(total + "\n");
