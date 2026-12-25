const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is "L" or "U" for motifs[i]. Return ["FIRST", t], ["SECOND", t] or ["DRAW", 0].
function borderGame(k, kinds, motifs) {
  // TODO: your code here
  return ["DRAW", 0];
}

// read the input, solve, print
