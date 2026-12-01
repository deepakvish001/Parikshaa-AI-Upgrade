const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
// Every price, sum and count is below 2^53, so plain Numbers are exact.
// a is sorted. Count the pairs i < j with a[i] + a[j] <= x.
function countUpto(a, x) {
  let l = 0, r = a.length - 1, cnt = 0;
  while (l < r) {
    if (a[l] + a[r] <= x) {
      cnt += r - l;
      l++;
    } else {
      r--;
    }
  }
  return cnt;
}
const out = [];
for (let k = 0; k < t; k++) {
  const n = data[pos++], L = data[pos++], R = data[pos++];
  const a = Float64Array.from(data.slice(pos, pos + n));
  pos += n;
  a.sort();
  out.push(countUpto(a, R) - countUpto(a, L - 1));
}
process.stdout.write(out.join("\n") + "\n");
