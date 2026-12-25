const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bookings[i] is [l, r]. Return [total free, longest free].
function freeTime(start, end, bookings) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
