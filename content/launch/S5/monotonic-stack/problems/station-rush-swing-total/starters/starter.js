const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum, over every stretch of consecutive days a[l..r], of
// (the biggest count in the stretch) - (the smallest count in the stretch), modulo 10^9 + 7.
// Count, for every day, how many stretches it is the maximum of, and the minimum of,
// with a stack of indices. The products pass 2^53: use BigInt for the sums.
function totalSwing(a) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
