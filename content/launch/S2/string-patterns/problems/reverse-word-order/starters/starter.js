const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Return the words of line from the last to the first, with exactly one space between two words
// and no space at the start or the end. The line can have extra spaces anywhere.
function reverseWords(line) {
  // TODO: your code here
  return "";
}

process.stdout.write(reverseWords(line) + "\n");
