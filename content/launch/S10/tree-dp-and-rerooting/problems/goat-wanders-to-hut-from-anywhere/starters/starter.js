const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trails holds [u, v, t, w]. Return n expected times for villages 1..n.
function wanderTimes(n, huts, trails) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
