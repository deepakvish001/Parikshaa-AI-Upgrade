const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Two answers come back in a small array [lo, hi]. Both start from a real value.
function minMax(a) {
  let lo = a[0];
  let hi = a[0];
  for (let i = 1; i < a.length; i++) {
    if (a[i] < lo) lo = a[i];
    if (a[i] > hi) hi = a[i];
  }
  return [lo, hi];
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  const [lo, hi] = minMax(a);
  out.push(lo + " " + hi);
}
process.stdout.write(out.join("\n") + "\n");
