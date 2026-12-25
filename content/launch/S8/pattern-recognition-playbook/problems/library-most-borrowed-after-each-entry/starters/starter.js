const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// entries holds [sign, x]. Return the screen after each entry.
function topBooks(entries) {
  // TODO: your code here
  return new Array(entries.length).fill(0);
}

// read the input, solve, print
