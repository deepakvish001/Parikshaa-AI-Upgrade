const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const c = data.slice(2, 2 + n);
// The count stays below about 2 * 10^10, far below 2^53, so a plain Number is exact.
const cnt = new Map();
let l = 0, total = 0;
for (let r = 0; r < n; r++) {
  const x = c[r];
  cnt.set(x, (cnt.get(x) || 0) + 1);
  while (cnt.get(x) > k) {   // only the new colour can be over k
    cnt.set(c[l], cnt.get(c[l]) - 1);
    l++;
  }
  total += r - l + 1;
}
process.stdout.write(total + "\n");
