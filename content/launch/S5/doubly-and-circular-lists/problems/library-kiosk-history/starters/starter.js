const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the history as a doubly linked list: real nodes, or an array pool
// (name[k], prv[k], nxt[k], -1 = none). cur is the node of the page on the screen.
const name = [];
const prv = [];
const nxt = [];
let cur = 0;

// Open page right after the current one (the forward part is thrown away). Return the page now shown.
function visitPage(page) {
  // TODO: your code here
  return "";
}

// Go back k pages, or as far as possible. Return the page now shown.
function goBack(k) {
  // TODO: your code here
  return "";
}

// Go forward k pages, or as far as possible. Return the page now shown.
function goForward(k) {
  // TODO: your code here
  return "";
}

// read the input, solve, print
