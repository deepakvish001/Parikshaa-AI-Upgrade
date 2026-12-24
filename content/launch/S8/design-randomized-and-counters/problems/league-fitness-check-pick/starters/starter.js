const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class CheckPool {
  constructor() {}
  join(id) { return 0; }
  leave(id) { return 0; }
  pick(r) { return -1; }
}

// read the input, solve, print
