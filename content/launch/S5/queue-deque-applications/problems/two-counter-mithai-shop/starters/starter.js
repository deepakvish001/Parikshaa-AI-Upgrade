const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Each counter is a queue of finish times on an array with a head index.
const q = [[], []];
const head = [0, 0];

// Remove everyone who has finished by time a, then return 0 for counter A or 1 for counter B.
function pickCounter(a) {
  // TODO: your code here
  return 0;
}

// The customer who arrived at time a joins counter c and needs s minutes. Return the finish time.
function joinCounter(c, a, s) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
