const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function shorter(a, b) {
  if (a.length !== b.length) return a.length < b.length;
  return a < b;
}

// words are the names. Return the shortest strip that shows them all.
function shortestText(words) {
  // TODO: your code here
  return "";
}

// read the input, solve, print
