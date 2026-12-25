const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// gates[i] = [a, b, c] of checkpoint i + 1. An event is [1, i, a, b, c] or [2, l, r, x].
// Return a list of [last pass, stops].
function passTrips(n, k, gates, events) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
