const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// p can be up to 2^60 - 1: use BigInt for p and for the count.
// Return [the crease at position p after n folds ("V" or "M"), the number of V creases among the first p].
function crease(n, p) {
  // TODO: your code here
  return ["V", 0n];
}

// read the input, solve, print
