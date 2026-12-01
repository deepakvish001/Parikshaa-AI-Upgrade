const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Return how many times the character c appears in text (case-sensitive).
function countChar(text, c) {
  // TODO: your code here
  return -1;
}

const text = lines[0].replace(/\r$/, "");
const c = lines[1].trim();
process.stdout.write(countChar(text, c) + "\n");
