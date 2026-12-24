const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class LiveScores {
  constructor(capacity, life) {}
  save(t, match, score) {}
  read(t, match) { return -1; }
  alive(t) { return 0; }
}

// read the input, solve, print
