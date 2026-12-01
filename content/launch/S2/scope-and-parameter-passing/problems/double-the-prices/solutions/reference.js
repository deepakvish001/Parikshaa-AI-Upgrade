const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is the caller's array, so a[i] = ... changes the caller's prices.
// Prices up to 4000000000 are exact in a JavaScript number.
function doubleAll(a) {
  for (let i = 0; i < a.length; i++) {
    a[i] = a[i] * 2;
  }
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
doubleAll(a);
process.stdout.write(a.join(" ") + "\n");
