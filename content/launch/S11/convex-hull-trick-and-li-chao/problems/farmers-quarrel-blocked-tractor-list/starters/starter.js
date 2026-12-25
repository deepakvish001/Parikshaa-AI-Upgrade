const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestAllowed(n, q, fee, rate, h, banned) {
  // TODO: your code here
  return new Array(q).fill(-1);
}

// read the input, solve, print
