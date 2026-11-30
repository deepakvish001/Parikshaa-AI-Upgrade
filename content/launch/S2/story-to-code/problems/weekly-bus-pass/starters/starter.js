const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the trips of week w (counted from 0): days 7w .. 7w + 6. The last week may be short.
function tripsInWeek(trips, w) {
  // TODO: your code here
  return 0;
}

// Return the smallest total cost: for each week, the cheaper of tickets (c per trip) and the pass (p).
function cheapestTotal(trips, c, p) {
  // TODO: your code here
  return 0;
}

// Return how many weeks use a pass (only when the pass is strictly cheaper).
function passWeeks(trips, c, p) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]), c = Number(data[1]), p = Number(data[2]);
const trips = new Array(n);
for (let i = 0; i < n; i++) trips[i] = Number(data[3 + i]);
process.stdout.write(cheapestTotal(trips, c, p) + " " + passWeeks(trips, c, p) + "\n");
