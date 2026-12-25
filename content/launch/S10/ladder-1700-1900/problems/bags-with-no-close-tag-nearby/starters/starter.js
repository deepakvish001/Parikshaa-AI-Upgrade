const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// position (from 1) of the latest earlier look-alike of each bag, 0 if none
function nearestBefore(w, D) {
  // TODO: your code here
  return new Array(w.length).fill(0);
}

function countClear(w, D, queries) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
