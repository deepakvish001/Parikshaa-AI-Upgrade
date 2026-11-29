const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A NEW list with the values strictly above the average, in the same order.
// x > total / n is tested as x * n > total. Both sides stay below 10^14, so a Number is exact.
function aboveAverage(v) {
  const n = v.length;
  let total = 0;
  for (const x of v) total += x;
  const above = [];
  for (let i = 0; i < n; i++) {
    const x = v[i];
    if (x * n > total) above.push(x);
  }
  return above;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const above = aboveAverage(v);
process.stdout.write(above.length + "\n" + above.join(" ") + "\n");
