const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Week w (counted from 0) is days 7w .. 7w + 6. The last week may be short.
function tripsInWeek(trips, w) {
  const n = trips.length;
  const start = 7 * w;
  let end = start + 7;
  if (end > n) end = n;
  let s = 0;
  for (let i = start; i < end; i++) s += trips[i];
  return s;
}

function cheapestTotal(trips, c, p) {
  const weeks = Math.floor((trips.length + 6) / 7);
  let total = 0;
  for (let w = 0; w < weeks; w++) {
    const ticket = c * tripsInWeek(trips, w);
    total += ticket <= p ? ticket : p;
  }
  return total;
}

// A week uses a pass only when the pass is strictly cheaper than the tickets.
function passWeeks(trips, c, p) {
  const weeks = Math.floor((trips.length + 6) / 7);
  let count = 0;
  for (let w = 0; w < weeks; w++) if (p < c * tripsInWeek(trips, w)) count++;
  return count;
}

const n = Number(data[0]), c = Number(data[1]), p = Number(data[2]);
const trips = new Array(n);
for (let i = 0; i < n; i++) trips[i] = Number(data[3 + i]);
process.stdout.write(cheapestTotal(trips, c, p) + " " + passWeeks(trips, c, p) + "\n");
