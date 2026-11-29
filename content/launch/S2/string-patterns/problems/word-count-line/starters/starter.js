const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Return the number of words in line. Words are separated by one or more spaces,
// and the line can start or end with spaces.
function countWords(line) {
  // TODO: your code here
  return 0;
}

process.stdout.write(countWords(line) + "\n");
