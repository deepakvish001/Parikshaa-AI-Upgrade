const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Exchange the counts in box i and box j (0-based) of the caller's array a. Return nothing.
function swapAt(a, i, j) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const q = Number(data[1 + n]);
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const i = Number(data[pos]), j = Number(data[pos + 1]);
  pos += 2;
  swapAt(a, i - 1, j - 1);
}
process.stdout.write(a.join(" ") + "\n");
