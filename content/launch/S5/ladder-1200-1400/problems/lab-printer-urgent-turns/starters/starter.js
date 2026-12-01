const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// u[i]: urgency of the job at place i of the line (place 0 is the front).
// Return an array: element i is the turn at which job i is printed (turns count from 1).
function printTurns(u) {
  // TODO: your code here
  return new Array(u.length).fill(0);
}

// read the input, solve, print
