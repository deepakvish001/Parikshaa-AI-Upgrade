const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Return the longest word of line. If several words are equally long, return the first one.
// Words are separated by one or more spaces, and the line can start or end with spaces.
function longestWord(line) {
  // TODO: your code here
  return "";
}

const best = longestWord(line);
process.stdout.write(best + " " + best.length + "\n");
