const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a[i], b[i]: guest i is in the hall from minute a[i] until minute b[i].
// Return [pairs, best guest, best count]: the number of pairs of guests who met, and the
// guest (numbered from 1) who met the most others, with that count.
function meetings(a, b) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
