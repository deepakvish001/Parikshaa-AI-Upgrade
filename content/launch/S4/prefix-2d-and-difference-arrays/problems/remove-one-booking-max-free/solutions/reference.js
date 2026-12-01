const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const D = data[pos++], n = data[pos++];
const L = new Int32Array(n), R = new Int32Array(n);
const d = new Int32Array(D + 2);   // d[D + 1] catches a booking that ends on day D
for (let k = 0; k < n; k++) {
  L[k] = data[pos++];
  R[k] = data[pos++];
  d[L[k]] += 1;
  d[R[k] + 1] -= 1;
}
// cover = bookings on this day; one[day] = days 1..day held by exactly 1 booking
const one = new Int32Array(D + 1);
let cover = 0, booked = 0;
for (let day = 1; day <= D; day++) {
  cover += d[day];
  if (cover > 0) booked++;
  one[day] = one[day - 1] + (cover === 1 ? 1 : 0);
}
let least = D + 1;
for (let k = 0; k < n; k++) {
  const lost = one[R[k]] - one[L[k] - 1];
  if (lost < least) least = lost;
}
process.stdout.write(booked - least + "\n");
