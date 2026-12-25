const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels: [u, v, w], questions: [c, k]. Return the answers.
function kthHardest(n, tunnels, questions) {
  // TODO: your code here
  return questions.map(() => 0);
}

// read the input, solve, print
