const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bookings[i] is [l, r]. Return [total free, longest free].
function freeTime(start, end, bookings) {
  bookings.sort((a, b) => a[0] - b[0]);
  let total = 0, longest = 0, busyUntil = start;
  for (const [from, to] of bookings) {
    const l = Math.max(from, start), r = Math.min(to, end);
    if (l >= r) continue;
    if (l > busyUntil) {
      total += l - busyUntil;
      longest = Math.max(longest, l - busyUntil);
    }
    busyUntil = Math.max(busyUntil, r);
  }
  total += end - busyUntil;
  longest = Math.max(longest, end - busyUntil);
  return [total, longest];
}

const bookings = [];
for (let i = 0; i < data[0]; i++) bookings.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(freeTime(data[1], data[2], bookings).join(" "));
