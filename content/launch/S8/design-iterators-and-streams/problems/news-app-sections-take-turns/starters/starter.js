const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class HomeFeed {
  constructor(lists) {}
  next() { return 0; }
  mute(s) { return 0; }
}

// read the input, solve, print
