const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array of the same size. Box i gets the left neighbour plus the right neighbour.
// A neighbour that does not exist counts as 0.
function neighbourSum(a) {
  const n = a.length;
  const b = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let left = 0;
    if (i > 0) left = a[i - 1];
    let right = 0;
    if (i < n - 1) right = a[i + 1];
    b[i] = left + right;
  }
  return b;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const b = neighbourSum(a);
process.stdout.write(b.join(" ") + "\n");
