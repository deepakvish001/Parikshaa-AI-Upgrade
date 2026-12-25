const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is true for a start line. Return the own time of each job 0..n-1.
function selfTimes(n, ids, kinds, times) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
