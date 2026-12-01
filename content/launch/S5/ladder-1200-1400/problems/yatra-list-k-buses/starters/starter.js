const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Nodes are objects { val, next }. Cut the chain into k parts (some may be null),
// sizes differing by at most 1, the bigger parts first. Return the k heads.
function splitIntoBuses(head, k) {
  // TODO: your code here
  return new Array(k).fill(null);
}

// read the input, solve, print
