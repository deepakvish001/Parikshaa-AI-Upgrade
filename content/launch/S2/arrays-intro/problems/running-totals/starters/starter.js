const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array r where r[i] = a[0] + a[1] + ... + a[i].
function runningTotals(a) {
  const n = a.length;
  const r = new Array(n).fill(0);
  // TODO: your code here
  return r;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = runningTotals(a);
process.stdout.write(r.join(" ") + "\n");
