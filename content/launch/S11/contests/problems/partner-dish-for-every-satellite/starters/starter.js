const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[0..m-1], a[0..n-1]. Return [score, count] for each satellite.
function partners(m, w, a) {
  // TODO: your code here
  return a.map(() => [0, 0]);
}

// read the input, solve, print
