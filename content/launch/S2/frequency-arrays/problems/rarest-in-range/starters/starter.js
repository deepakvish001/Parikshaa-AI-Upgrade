const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Among the codes lo..hi that appear at least once in a, return the one with the
// smallest count (the smaller code on a tie). Return -1 if none of them appears.
function rarestInRange(a, lo, hi) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const lo = Number(data[1]);
const hi = Number(data[2]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[3 + i]);
process.stdout.write(rarestInRange(a, lo, hi) + "\n");
