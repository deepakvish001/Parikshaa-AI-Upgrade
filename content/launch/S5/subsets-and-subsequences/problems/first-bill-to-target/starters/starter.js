const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Return true if the notes a[i..] can add to sum and reach exactly k (take note i before skipping it).
// cur holds the 1-based indices taken so far; on true, leave the answer in cur.
function findFirst(a, i, sum, k, cur) {
  // TODO: your code here
  return false;
}

// read the input, solve, print
