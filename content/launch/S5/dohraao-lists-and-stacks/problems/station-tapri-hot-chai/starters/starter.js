const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A glass made at minute g is hot at minute t when t - g <= h. Minutes never go down.
// All the work of all serveCustomer calls together must be O(n).

// A glass of chai is ready at minute t.
function glassReady(t) {
  // TODO: your code here
}

// A customer comes at minute t. Return the minute the oldest hot glass was made
// (that glass is sold), or -1 if no glass is hot.
function serveCustomer(t) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
