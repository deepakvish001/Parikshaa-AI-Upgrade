const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Pick / not-pick over the items w[i..end-1]: append the sum of every choice to out.
// Sums stay below 2^53, so a Number is exact.
function listSums(w, i, end, s, out) {
  // TODO: your code here
}

// Return the largest total <= W of some set of the values in w (0 if none fits).
// Split w into two halves, list the sums of each half, sort one, binary search.
function bestLoad(w, W) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
