const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the length of the longest block of equal neighbours, and its value.
// On a tie, use the block that comes first.
function longestSameRun(a) {
  // TODO: your code here
  return { length: 0, value: 0 };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = longestSameRun(a);
process.stdout.write(r.length + " " + r.value + "\n");
