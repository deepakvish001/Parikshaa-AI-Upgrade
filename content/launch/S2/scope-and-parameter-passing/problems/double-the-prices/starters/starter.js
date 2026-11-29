const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Double every price in a. a is the caller's array, so change a[i] directly.
// Return nothing.
function doubleAll(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
doubleAll(a);
process.stdout.write(a.join(" ") + "\n");
