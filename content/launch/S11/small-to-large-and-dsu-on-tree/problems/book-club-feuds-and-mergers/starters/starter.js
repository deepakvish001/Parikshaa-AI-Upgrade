const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
function answerEvents(n, t, a, b) {
  // TODO: your code here
  return "Y".repeat(t.length);
}

// read the input, solve, print
