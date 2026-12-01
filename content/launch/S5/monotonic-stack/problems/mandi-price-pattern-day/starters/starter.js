const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the first day k (counted from 1) for which there are days i < j < k with
// a[i] < a[k] < a[j], or -1 if there is no such day. Equal prices do not count.
// Use a stack of possible peak days, and remember the lowest price before each of them.
function firstSettleDay(a) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
