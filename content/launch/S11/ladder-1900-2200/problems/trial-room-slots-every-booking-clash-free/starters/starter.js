const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
function assignSlots(n, d, a, c) {
  // TODO: your code here
  return [];
}

const n = data[0];
const d = data[1];
const a = [];
const c = [];
for (let i = 0; i < n * d; i++) {
  a.push(data[2 + 2 * i]);
  c.push(data[3 + 2 * i]);
}
// solve and print
