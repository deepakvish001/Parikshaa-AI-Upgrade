const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the letter after c. After 'z' comes 'a'.
function nextLetter(c) {
  // TODO: your code here
  return c;
}

// Return a new word where every letter of s is replaced by nextLetter of it.
function shiftWord(s) {
  // TODO: your code here
  return "";
}

process.stdout.write(shiftWord(data[0]) + "\n");
