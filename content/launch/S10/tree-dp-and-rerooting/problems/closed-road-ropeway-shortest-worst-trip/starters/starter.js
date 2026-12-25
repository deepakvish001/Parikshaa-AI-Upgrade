const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Road i joins u[i] and v[i]. Return n - 1 answers, one for each road.
function worstTrips(n, u, v) {
  // TODO: your code here
  return new Array(n - 1).fill(0);
}

// read the input, solve, print
