const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const n = Number(data[0]);
// A square can be 10^18, more than 2^53, so the squares are BigInt. The comparisons use plain
// numbers: |a| up to 10^9 is exact.
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// The largest square is at one of the 2 ends. Fill res from the back with the larger end square.
const res = new Array(n);
let l = 0, r = n - 1;
for (let k = n - 1; k >= 0; k--) {
  if (Math.abs(a[l]) > Math.abs(a[r])) {
    res[k] = BigInt(a[l]) * BigInt(a[l]);
    l++;
  } else {
    res[k] = BigInt(a[r]) * BigInt(a[r]);
    r--;
  }
}
process.stdout.write(res.join(" ") + "\n");
