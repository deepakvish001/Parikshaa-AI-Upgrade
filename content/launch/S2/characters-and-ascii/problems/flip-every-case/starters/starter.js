const line = require("fs").readFileSync(0, "utf8").split("\n")[0];

// Return c with its case flipped if it is a letter; return any other character unchanged.
function flipLetter(c) {
  // TODO: your code here
  return c;
}

// Return a new line where every character of s goes through flipLetter.
function flipLine(s) {
  // TODO: your code here
  return "";
}

process.stdout.write(flipLine(line) + "\n");
