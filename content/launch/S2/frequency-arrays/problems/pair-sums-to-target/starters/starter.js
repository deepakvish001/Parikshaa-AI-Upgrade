const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many pairs i < j have a[i] + a[j] === target.
function countPairs(a, target) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const target = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
process.stdout.write(countPairs(a, target) + "\n");
