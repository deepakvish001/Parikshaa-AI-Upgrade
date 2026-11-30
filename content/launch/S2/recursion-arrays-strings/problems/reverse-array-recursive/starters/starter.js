const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse a in place, using recursion (no loop). Let j = n - 1 - i.
// Base case: i >= j, nothing is left to swap. Otherwise swap a[i] and a[j], then call reverseFrom(a, i + 1).
function reverseFrom(a, i) {
  // TODO: your code here
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
reverseFrom(a, 0);
process.stdout.write(a.join(" ") + "\n");
