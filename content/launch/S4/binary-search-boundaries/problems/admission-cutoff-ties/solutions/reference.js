const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // a[0..n-1], non-increasing
pos += n;
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[pos++];
  const cut = a[k - 1];
  // first true of "a[i] <= cut": the first rank that has the cutoff score
  let lo = 0, hi = n - 1, first = k - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= cut) {
      first = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  // last true of "a[i] >= cut": the last rank that has the cutoff score
  lo = 0;
  hi = n - 1;
  let last = k - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= cut) {
      last = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push(cut + " " + (last - first + 1));
}
process.stdout.write(out.join("\n") + "\n");
