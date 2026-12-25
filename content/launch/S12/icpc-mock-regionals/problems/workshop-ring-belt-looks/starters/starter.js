const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// commands holds [kind, x, y]. Return [looks, finalBelt].
function runBelt(belt, commands) {
  // TODO: your code here
  return [[], belt];
}

// read the input, solve, print
