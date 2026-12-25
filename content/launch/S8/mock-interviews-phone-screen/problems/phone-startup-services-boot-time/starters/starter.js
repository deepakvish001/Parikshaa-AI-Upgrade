const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
function bootTime(n, t, before, after) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
