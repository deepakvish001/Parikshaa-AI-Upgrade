const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// phones[i] is the app set of phone i as a bit mask. Return one count for each phone.
function sharedExactly(n, m, k, phones) {
  // TODO: your code here
  return phones.map(() => 0);
}

// read the input, solve, print
