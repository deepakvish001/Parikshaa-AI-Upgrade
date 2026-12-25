const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [lonely bookings, two-way pairs].
function oneWayBookings(n, src, dst) {
  const pack = (a, b) => (BigInt(a) << 30n) | BigInt(b);
  const booked = new Set();
  for (let i = 0; i < n; i++) booked.add(pack(src[i], dst[i]));
  const both = new Set();
  let lonely = 0;
  for (let i = 0; i < n; i++) {
    const a = src[i], b = dst[i];
    if (booked.has(pack(b, a))) both.add(pack(Math.min(a, b), Math.max(a, b)));
    else lonely++;
  }
  return [lonely, both.size];
}

const n = data[0];
const src = [], dst = [];
for (let i = 0; i < n; i++) {
  src.push(data[1 + 2 * i]);
  dst.push(data[2 + 2 * i]);
}
console.log(oneWayBookings(n, src, dst).join(" "));
