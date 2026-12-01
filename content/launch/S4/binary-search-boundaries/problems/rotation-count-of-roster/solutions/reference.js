const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  // a[i] <= last is false on the part that moved to the front and true from the smallest number on.
  // First true is the index of the smallest number, which is the number of turns k.
  const last = a[n - 1];
  let ans = n - 1;
  let lo = 0, hi = n - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= last) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
