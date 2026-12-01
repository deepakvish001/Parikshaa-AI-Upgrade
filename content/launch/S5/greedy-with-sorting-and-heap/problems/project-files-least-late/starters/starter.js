const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// File i takes hours[i] hours and is due at hour due[i]. One file at a time, from hour 0.
// Return the smallest possible value of the largest lateness, where lateness = max(0, finish - due).
function leastLateness(hours, due) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
