const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// minutes: [l, r, v]. questions: [p, s, e]. Return the answers in the order of the questions.
function emptyMinutes(people, minutes, questions) {
  // TODO: your code here
  return questions.map(() => 0);
}

// read the input, solve, print
