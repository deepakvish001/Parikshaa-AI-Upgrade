const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Course i takes dur[i] days and must be finished by the end of day due[i].
// Courses are done one after another, starting on day 1, each at most once.
// Return [most courses, fewest total days among the plans with that many courses].
// JavaScript has no priority queue: write a small max-heap.
function bestPlan(dur, due) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
