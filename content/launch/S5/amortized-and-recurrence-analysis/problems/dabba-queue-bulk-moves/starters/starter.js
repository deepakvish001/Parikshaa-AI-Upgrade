const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: dabbas in crate A, dabbas in crate B, dabbas gone, and moves so far.
let a = 0;
let b = 0;
let gone = 0;
let moves = 0;

// k new dabbas go on top of crate A.
function addDabbas(k) {
  // TODO: your code here
}

// The k oldest dabbas leave, one by one. Do not loop k times: k can be 10^9.
function removeDabbas(k) {
  // TODO: your code here
}

// Return the number of the oldest dabba (carrying first if crate B is empty), or -1 if none.
function peekOldest() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
