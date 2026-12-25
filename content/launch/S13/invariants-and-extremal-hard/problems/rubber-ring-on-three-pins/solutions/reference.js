const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Pin i has the place (x[i], y[i]), i from 0. Return three pin numbers from 1.
function threePins(x, y, k) {
  const n = x.length;
  let a = 0, b = -1;
  for (let i = 1; i < n; i++) {
    if (y[i] < y[a] || (y[i] === y[a] && x[i] < x[a])) a = i;
  }
  for (let i = 0; i < n; i++) {
    if (i === a) continue;
    if (b < 0 || (x[b] - x[a]) * (y[i] - y[a]) - (y[b] - y[a]) * (x[i] - x[a]) < 0) b = i;
  }
  // the cotangent of the angle a-i-b: a wider angle gives a smaller number
  const order = [];
  for (let i = 0; i < n; i++) {
    if (i === a || i === b) continue;
    const ax = x[a] - x[i], ay = y[a] - y[i], bx = x[b] - x[i], by = y[b] - y[i];
    order.push([(ax * bx + ay * by) / (ax * by - ay * bx), i]);
  }
  order.sort((p, q) => p[0] - q[0]);
  return [a + 1, b + 1, order[k][1] + 1];
}

const [n, k] = data;
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(threePins(x, y, k).join(" "));
