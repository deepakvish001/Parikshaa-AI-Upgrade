const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array of every value that appears exactly k times in a, from smallest to largest.
// Return an empty array if there is none.
function valuesSeenK(a, k) {
  // TODO: your code here
  return [];
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const found = valuesSeenK(a, k);
process.stdout.write((found.length === 0 ? "NONE" : found.join(" ")) + "\n");
