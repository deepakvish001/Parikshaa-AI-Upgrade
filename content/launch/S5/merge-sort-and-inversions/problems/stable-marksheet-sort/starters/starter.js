const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let tmp = []; // one shared buffer for every merge

// Sort order[lo..hi] (input positions of students) by marks[...], highest first, with merge sort.
// Students with equal marks must keep their input order.
function mergeSortByMarks(order, marks, lo, hi) {
  // TODO: your code here
}

// Return how many positions p have order[p] != p.
function countMoved(order) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
