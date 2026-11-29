const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array: box i holds the left neighbour plus the right neighbour.
// A neighbour that does not exist counts as 0.
function neighbourSum(a) {
  const n = a.length;
  const b = new Array(n).fill(0);
  // TODO: your code here
  return b;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const b = neighbourSum(a);
process.stdout.write(b.join(" ") + "\n");
