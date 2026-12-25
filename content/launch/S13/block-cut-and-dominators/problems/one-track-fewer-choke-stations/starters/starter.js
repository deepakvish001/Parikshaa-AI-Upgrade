const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];


// w[1..n] are the loads, track i joins a[i] and b[i]. Return the smallest risk.
function leastRisk(n, w, a, b) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
