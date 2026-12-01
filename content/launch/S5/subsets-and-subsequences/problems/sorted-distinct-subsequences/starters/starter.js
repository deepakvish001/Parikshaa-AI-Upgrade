const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Letters 0 .. i - 1 of s are decided and cur holds the taken ones, in order.
// Skip s[i], then take it. At i === s.length, add cur.join("") to the Set found (but not the empty word).
function collectSubsequences(s, i, cur, found) {
  // TODO: your code here
}

// read the input, solve, print
