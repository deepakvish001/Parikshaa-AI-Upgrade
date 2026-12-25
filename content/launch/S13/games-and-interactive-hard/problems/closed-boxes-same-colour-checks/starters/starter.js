const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const limit = Number(data[1]);
const hidden = data[2];
let asked = 0;

function ask(i, j) {
  if (++asked > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return hidden[i - 1] === hidden[j - 1];
}

// Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
function majorityBox(n, q) {
  // TODO: your code here
  return 0;
}

console.log(majorityBox(n, limit));
