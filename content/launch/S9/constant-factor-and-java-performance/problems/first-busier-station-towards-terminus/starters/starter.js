const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crowd[1..n]; track i joins a[i] and b[i]. Return the helpers of stations 1..n.
function busierStation(n, crowd, a, b) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
