const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [length, first day] of the shortest run of consecutive days with total >= k,
// the earliest one if several are equally short, or [-1, -1] if there is none. Days count from 1.
function shortestStreak(a, k) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
