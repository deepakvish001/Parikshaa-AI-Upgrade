const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// An action is a number: 0..6 = that many runs, 7 = a wicket.
const OUT = 7;
let score = 0;
let wk = 0;

// A new ball: do action a. It can be undone later.
function newAction(a) {
  // TODO: your code here
}

// Take back the newest action still in effect, if there is one.
function undo() {
  // TODO: your code here
}

// Do again the newest undone action, if there is one.
function redo() {
  // TODO: your code here
}

// read the input, solve, print
