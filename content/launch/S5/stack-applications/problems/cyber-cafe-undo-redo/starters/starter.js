const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every function must be O(1) (amortised): undo and redo of a long delete must not move every letter.

// Add the letter c at the end of the text. This is an edit: it clears the redo list.
function typeChar(c) {
  // TODO: your code here
}

// Delete the last k letters (all of them if the text is shorter). If the text is empty, do nothing.
function deleteLast(k) {
  // TODO: your code here
}

// Undo the newest edit that is not undone yet (if any).
function undo() {
  // TODO: your code here
}

// Redo the newest undone edit (if any).
function redo() {
  // TODO: your code here
}

// Return the p-th letter of the text (from 1), or "-" if the text is shorter than p.
function charAt(p) {
  // TODO: your code here
  return "-";
}

// read the input, solve, print
