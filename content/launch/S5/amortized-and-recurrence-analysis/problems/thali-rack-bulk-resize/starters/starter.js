const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: the slots of the rack, the thalis on it, and the thalis moved so far.
let cap = 1;
let size = 0;
let copies = 0;

// k thalis arrive one by one. Do not loop k times: k can be 10^9.
function addThalis(k) {
  // TODO: your code here
}

// k thalis leave one by one (k is at most the thalis on the rack). Do not loop k times.
function removeThalis(k) {
  // TODO: your code here
}

// read the input, solve, print
