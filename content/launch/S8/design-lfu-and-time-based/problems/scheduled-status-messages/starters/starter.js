const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class StatusPlan {
  schedule(person, time, status) { return 0; }
  cancel(person, time) { return 0; }
  statusAt(person, time) { return 0; }
}

// read the input, solve, print
