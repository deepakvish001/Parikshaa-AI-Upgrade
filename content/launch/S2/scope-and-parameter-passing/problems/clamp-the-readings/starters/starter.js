const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Change the caller's array a: below lo becomes lo, above hi becomes hi. Return nothing.
function clampAll(a, lo, hi) {
  // TODO: your code here
}

const n = Number(data[0]), lo = Number(data[1]), hi = Number(data[2]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[3 + i]);
clampAll(a, lo, hi);
process.stdout.write(a.join(" ") + "\n");
