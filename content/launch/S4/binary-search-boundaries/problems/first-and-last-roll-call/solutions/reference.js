const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  // First true: the first index with a[mid] >= x. n means "every room is below x".
  let first = n;
  let lo = 0, hi = n - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= x) {
      first = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  if (first === n || a[first] !== x) {
    out.push("-1 -1");
    continue;
  }
  // Last true: the last index with a[mid] <= x. It exists, because a[first] === x.
  let last = -1;
  lo = 0;
  hi = n - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= x) {
      last = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push((first + 1) + " " + (last + 1));
}
process.stdout.write(out.join("\n") + "\n");
