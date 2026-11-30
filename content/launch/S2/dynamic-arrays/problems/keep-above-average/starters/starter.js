const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a NEW array with the values strictly above the average, in the same order.
// Tip: compare x * n with the total instead of dividing.
function aboveAverage(v) {
  const above = [];
  // TODO: your code here
  return above;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const above = aboveAverage(v);
process.stdout.write(above.length + "\n" + above.join(" ") + "\n");
