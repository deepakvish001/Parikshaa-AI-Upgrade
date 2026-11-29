const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a[i] + a[i + 1] + ... + a[n - 1], using recursion (no loop).
// Base case: i == n, nothing is left. Recursive case: a[i] + sumFrom(a, i + 1).
function sumFrom(a, i) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
process.stdout.write(String(sumFrom(a, 0)) + "\n");
