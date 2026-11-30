const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the total kms from runner start to the end of the chain (runner 0 means the race has ended).
// The chain can be 10^5 runners long, so a loop is the safe choice in JavaScript.
function relayTotal(start, v, nx) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
