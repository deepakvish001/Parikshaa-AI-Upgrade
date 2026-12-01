const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
// used[i] tells who is seated. Return how many ways there are to fill the other seats
// so that every two neighbours differ in height by at most d.
function countSeatings(h, d, used, last, placed) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
