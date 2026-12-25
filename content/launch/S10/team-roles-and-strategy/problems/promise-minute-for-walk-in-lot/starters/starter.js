const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
function promiseTimes(d, c, xs) {
  // TODO: your code here
  return xs.map(() => -1);
}

// read the input, solve, print
