const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Friends 1..i-1 already have a receiver. Choose a receiver for friend i:
// not taken yet, not i, not i's roommate. When i > n, record the way.
function giveFrom(i) {
  // TODO: your code here
}

// read the input, solve, print
