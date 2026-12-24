const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class HintLimit {
  constructor(k, window) {}
  tap(player, t) { return 0; }
}

// read the input, solve, print
