const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
// Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
// first mistake (tokens.length + 1 if some tags are still open at the end).
function checkTags(tokens) {
  // TODO: your code here
  return "";
}

// read the input, solve, print
