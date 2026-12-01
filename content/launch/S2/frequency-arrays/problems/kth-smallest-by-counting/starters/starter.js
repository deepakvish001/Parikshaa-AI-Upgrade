const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every k in ks, find the k-th smallest value of a, counting repeats,
// and return the answers as an array, in the order of the queries.
function kthSmallestValues(a, ks) {
  // TODO: your code here
  return ks.map(() => 0);
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const ks = new Array(q);
for (let j = 0; j < q; j++) ks[j] = Number(data[2 + n + j]);
process.stdout.write(kthSmallestValues(a, ks).join("\n") + "\n");
