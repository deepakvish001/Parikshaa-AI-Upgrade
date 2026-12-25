const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest finishing minute modulo 1000000007.
function lastMinute(a, b) {
  const people = a.map((fixed, i) => [fixed, b[i]]);
  people.sort((x, y) => x[0] * y[1] - y[0] * x[1]);
  let now = 0;
  for (const [fixed, rate] of people) now = (now * (rate + 1) + fixed) % 1000000007;
  return now;
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(String(lastMinute(a, b)));
