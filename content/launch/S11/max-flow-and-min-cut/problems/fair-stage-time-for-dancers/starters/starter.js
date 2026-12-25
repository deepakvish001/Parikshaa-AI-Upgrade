const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return k pairs [p, q], the share of each dancer in lowest terms.
function fairShares(k, m, minutes, can) {
  // TODO: your code here
  return Array.from({ length: k }, () => [0, 1]);
}

// read the input, solve, print
