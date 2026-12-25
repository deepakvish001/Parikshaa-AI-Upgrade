const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// type[i] is 1 (add) or 2 (take out), hour[i] is the ready hour. Return the q answers.
function finishHours(k, type, hour) {
  // TODO: your code here
  return type.map(() => 0);
}

// read the input, solve, print
