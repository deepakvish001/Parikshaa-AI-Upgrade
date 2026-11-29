const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return (n + 1) / 2 sums: box i plus its mirror box n - 1 - i.
// For odd n the middle box is its own mirror, so it is added to itself.
function mirrorPairSums(a) {
  const n = a.length;
  const m = Math.floor((n + 1) / 2);
  const r = new Array(m).fill(0);
  // TODO: your code here
  return r;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = mirrorPairSums(a);
process.stdout.write(r.join(" ") + "\n");
