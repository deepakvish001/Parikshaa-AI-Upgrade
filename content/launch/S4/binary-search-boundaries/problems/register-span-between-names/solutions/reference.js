const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), q = Number(data[pos++]);
// The names of the sorted book. Strings of lowercase letters compare in dictionary order with < and >.
const a = data.slice(pos, pos + n);
pos += n;
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++], y = data[pos++];
  // first true: the first line whose name is >= x (n if there is none)
  let lo = 0, hi = n - 1, f = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= x) {
      f = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  // last true: the last line whose name is <= y (-1 if there is none)
  lo = 0;
  hi = n - 1;
  let l = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= y) {
      l = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  const hasX = f < n && a[f] === x;
  const hasY = l >= 0 && a[l] === y;
  out.push(hasX && hasY ? l - f + 1 : 0);
}
process.stdout.write(out.join("\n") + "\n");
