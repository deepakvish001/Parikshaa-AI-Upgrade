const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array of the same size. Box i gets a[i] minus the first day's delay a[0].
function gapFromFirst(a) {
  const n = a.length;
  const b = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    b[i] = a[i] - a[0];
  }
  return b;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const b = gapFromFirst(a);
process.stdout.write(b.join(" ") + "\n");
