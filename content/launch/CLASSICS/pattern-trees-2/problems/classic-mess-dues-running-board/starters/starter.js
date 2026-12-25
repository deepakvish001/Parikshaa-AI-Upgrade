const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the children of record i, 0 for none. Return the new values of records 1..n.
function greaterSum(n, key, left, right) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
