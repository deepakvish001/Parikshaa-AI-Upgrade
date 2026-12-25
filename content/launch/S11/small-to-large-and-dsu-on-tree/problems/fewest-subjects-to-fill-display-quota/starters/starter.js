const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// All arrays are 1-indexed; parent[1] is 0. Return the answers for branches 1..n.
function minSubjects(n, parent, subject, quota) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
