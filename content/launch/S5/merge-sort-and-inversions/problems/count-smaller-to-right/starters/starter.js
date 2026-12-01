const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Sort idx[lo..hi] by score a[idx[k]] with merge sort (tmp is the buffer), and add to cnt[s], for each
// student s in this part, how many students to the right of s inside this part have a smaller score.
function countSmaller(a, idx, tmp, cnt, lo, hi) {
  // TODO: your code here
}

// read the input, solve, print
