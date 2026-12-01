const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// Every number here is at most about 10^12, far below 2^53, so plain Numbers are exact.
const a = data.slice(pos, pos + n);
pos += n;
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[pos++];
  // first i with a[i] - i - 1 >= k, or n
  let lo = 0, hi = n - 1, ans = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] - mid - 1 >= k) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(k + ans);
}
process.stdout.write(out.join("\n") + "\n");
