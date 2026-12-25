const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks: pairs [a, b]. Return the villages of plan k, or [] if there is none.
// A k above 2^53 is rounded, but the number of plans is far below that.
function kthPlan(n, tracks, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
