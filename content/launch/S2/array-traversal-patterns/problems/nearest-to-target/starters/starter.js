const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the value of a closest to t. On a tie, return the smaller value.
function nearestToTarget(a, t) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const t = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
process.stdout.write(String(nearestToTarget(a, t)) + "\n");
