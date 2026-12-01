const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const D = data[pos++], n = data[pos++];
const L = [], R = [];   // booking k covers days L[k]..R[k]
for (let k = 0; k < n; k++) {
  L.push(data[pos++]);
  R.push(data[pos++]);
}
// TODO: count how many bookings cover each day
// TODO: find the booking whose cancel frees the fewest days
const best = 0;   // TODO: the most days that stay booked
process.stdout.write(best + "\n");
