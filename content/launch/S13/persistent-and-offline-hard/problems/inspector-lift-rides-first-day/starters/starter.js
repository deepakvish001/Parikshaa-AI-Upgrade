const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels[d - 1] = [u, v] of day d, trips[j] = [l, r, k]. Return the answers.
function firstDays(n, tunnels, trips) {
  // TODO: your code here
  return trips.map(() => 0);
}

// read the input, solve, print
