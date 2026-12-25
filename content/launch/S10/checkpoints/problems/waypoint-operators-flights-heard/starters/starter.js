const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// airways[k] = [u, v], flights[k] = [s, t]. Return the count for waypoints 1..n, in order.
function heardFlights(n, airways, flights) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
