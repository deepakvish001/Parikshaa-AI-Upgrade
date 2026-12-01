const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let cols = [];       // cols[c]: the addend letters in column c, counted from the right
let resultCol = [];  // resultCol[c]: the result letter in column c
let val = {};        // digit of each letter, -1 while unknown
let used = [];
let lead = new Set();
let letters = [];    // the letters of the puzzle in alphabetical order
let cnt = 0;
let best = null;

// Work on column col (0 = the rightmost): give digits to its addend letters from index k on,
// then check its result letter and move on with the carry. At the end count a solution if carry is 0.
function solveColumn(col, k, colSum, carry) {
  // TODO: your code here
}

// Return the number of solutions; best gets the smallest digit string (letters in alphabetical order).
function solvePuzzle(puzzle) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
