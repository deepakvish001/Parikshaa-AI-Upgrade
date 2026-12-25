const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// link i goes from u[i] to v[i]. Return the sum over all pairs.
function sharedStations(n, u, v) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
