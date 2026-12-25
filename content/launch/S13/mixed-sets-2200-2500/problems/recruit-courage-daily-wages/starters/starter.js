const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// aim and step are 0-indexed, questions is a list of [l, r] with days from 1. Return the answers.
function totalWages(aim, step, questions) {
  // TODO: your code here
  return questions.map(() => 0);
}

// read the input, solve, print
