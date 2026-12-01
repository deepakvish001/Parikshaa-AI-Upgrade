const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the text as a doubly linked list: real nodes, or an array pool
// (ch[k], prv[k], nxt[k]). Sentinels at both ends make every case the same.
// cur is the node just left of the cursor.
const ch = [];
const prv = [];
const nxt = [];
let cur = 0;

// Type the letter c at the cursor; the cursor ends up right after it.
function insertChar(c) {
  // TODO: your code here
}

// Delete the letter left of the cursor, if there is one.
function backspace() {
  // TODO: your code here
}

function moveLeft() {
  // TODO: your code here
}

function moveRight() {
  // TODO: your code here
}

// read the input, solve, print
