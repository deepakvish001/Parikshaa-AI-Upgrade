const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// cost[i] = [a, b]; busy: [u, v, p]; rules: [u, v, q]; junctions are 0..n-1. Return the smallest total.
function cheapestDuty(cost, busy, rules) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
