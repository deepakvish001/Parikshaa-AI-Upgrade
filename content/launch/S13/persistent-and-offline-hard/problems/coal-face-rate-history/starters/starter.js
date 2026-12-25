const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// commands[i - 1] = [l, r, v] of hour i, questions[j] = [l, r, a, b]. Return the answers.
function coalDug(n, commands, questions) {
  // TODO: your code here
  return questions.map(() => 0);
}

// read the input, solve, print
