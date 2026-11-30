const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Push to out the k-th list, in dictionary order, among the non-empty increasing lists
// made of the numbers lo..n. k can be about 1.15 * 10^18, past 2^53: read it with BigInt.
function kthList(lo, n, k, out) {
  // TODO: your code here
}

// read the input, solve, print
