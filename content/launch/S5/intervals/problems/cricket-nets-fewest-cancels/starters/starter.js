const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// bookings: [l, r] pairs; a session uses the net during [l, r).
// Return the fewest sessions to cancel so that no two kept sessions use the net at the same time.
function fewestCancels(bookings) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
