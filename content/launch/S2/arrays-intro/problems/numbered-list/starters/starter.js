const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Print one line per item: its number (starting at 1), a colon, a space, and its price.
// Tip: collect the lines in an array and print them once with process.stdout.write.
function printNumbered(a) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
printNumbered(a);
