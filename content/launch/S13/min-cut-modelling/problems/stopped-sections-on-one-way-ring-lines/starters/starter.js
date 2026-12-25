const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// lines: [w, stops], stops are 0..n-1 in riding order. Return the array of counts.
function countCheapPairs(n, lines, budgets) {
  // TODO: your code here
  return budgets.map(() => 0);
}

// read the input, solve, print
