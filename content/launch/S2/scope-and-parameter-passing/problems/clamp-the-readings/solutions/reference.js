const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is the caller's array: below lo becomes lo, above hi becomes hi.
function clampAll(a, lo, hi) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] < lo) {
      a[i] = lo;
    } else if (a[i] > hi) {
      a[i] = hi;
    }
  }
}

const n = Number(data[0]), lo = Number(data[1]), hi = Number(data[2]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[3 + i]);
clampAll(a, lo, hi);
process.stdout.write(a.join(" ") + "\n");
