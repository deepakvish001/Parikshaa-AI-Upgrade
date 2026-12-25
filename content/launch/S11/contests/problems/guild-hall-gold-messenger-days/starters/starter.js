const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[i] = [u, v, l, r]. Return an array of answers for workshops 1..n.
function reachDays(n, days, lanes) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
