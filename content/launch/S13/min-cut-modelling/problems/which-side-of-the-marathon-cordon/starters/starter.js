const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// each road is [u, v, c]; each question is [u, v]. Return the array of answers.
function cordonQuestions(n, roads, questions) {
  // TODO: your code here
  return questions.map(() => "NEVER");
}

// read the input, solve, print
