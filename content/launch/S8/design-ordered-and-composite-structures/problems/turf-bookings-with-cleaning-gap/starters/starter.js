const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class TurfDiary {
  constructor(gap) {}
  book(start, end) { return 0; }
  cancel(start) { return 0; }
}

// read the input, solve, print
