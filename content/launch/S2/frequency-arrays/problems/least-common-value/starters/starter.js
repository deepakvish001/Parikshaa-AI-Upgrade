const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000;

// Return the number from a with the smallest count (only numbers that appear count).
// On a tie, return the smallest such number.
function leastCommon(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(leastCommon(a) + "\n");
