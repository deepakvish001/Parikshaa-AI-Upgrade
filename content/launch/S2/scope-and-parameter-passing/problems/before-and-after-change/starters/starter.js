const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add x to positions l..r of a (1-based, both ends included). Change the array a itself.
function addRange(a, l, r, x) {
  // TODO: your code here
}

// Return [lo, hi]: the smallest and the biggest value in a.
function minAndMax(a) {
  // TODO: your code here
  return [0, 0];
}

const n = Number(data[0]), q = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  addRange(a, Number(data[pos]), Number(data[pos + 1]), Number(data[pos + 2]));
  pos += 3;
}
const [lo, hi] = minAndMax(a);
process.stdout.write(a.join(" ") + "\n" + lo + " " + hi + "\n");
