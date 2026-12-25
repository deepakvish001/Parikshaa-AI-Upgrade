const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let points = 0;
for (let i = 0; i < n; i++) {
  const x = data[2 * i + 1];
  const y = data[2 * i + 2];
  if (x > y) points += 3;
  else if (x === y) points += 1;
}
console.log(points);
