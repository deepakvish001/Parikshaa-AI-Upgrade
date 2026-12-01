const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Lengths go past 2^53: use BigInt. Store any length >= CAP as CAP; every p is at most 10^18.
const CAP = 2000000000000000000n;

// Return the p-th character (from 1) of the decoded pattern of s, or "-" if it is shorter than p.
// Do not build the decoded string, and do not use recursion: use a stack.
function kthChar(s, p) {
  // TODO: your code here
  return "-";
}

// read the input, solve, print
