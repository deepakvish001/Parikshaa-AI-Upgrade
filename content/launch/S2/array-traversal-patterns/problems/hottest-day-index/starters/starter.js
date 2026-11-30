const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the box (0-based index) of the highest temperature.
// If two days tie, return the first of them.
function hottestDay(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(hottestDay(a) + 1) + "\n");
