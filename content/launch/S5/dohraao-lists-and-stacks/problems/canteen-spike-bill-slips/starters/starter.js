const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the slips so that every function takes O(1) time: do not add up k slips on each question.

// A new slip of x rupees goes on top of the spike.
function pushSlip(x) {
  // TODO: your code here
}

// The top slip is pulled off. On an empty spike nothing happens.
function pullSlip() {
  // TODO: your code here
}

// Return the total of the top k slips (all of them if fewer than k; 0 for an empty spike).
function topTotal(k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
