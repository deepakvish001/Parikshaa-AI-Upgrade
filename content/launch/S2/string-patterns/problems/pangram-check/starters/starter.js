const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Return how many of the 26 letters a to z do NOT appear in line.
// A capital and its small letter are the same letter. Skip everything that is not a letter.
function countMissing(line) {
  // TODO: your code here
  return -1;
}

const missing = countMissing(line);
process.stdout.write((missing === 0 ? "YES" : String(missing)) + "\n");
