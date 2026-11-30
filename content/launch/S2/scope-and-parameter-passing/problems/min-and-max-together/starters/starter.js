const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a small array [lo, hi]: the smallest and the biggest number in a.
function minMax(a) {
  // TODO: your code here
  return [0, 0];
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
