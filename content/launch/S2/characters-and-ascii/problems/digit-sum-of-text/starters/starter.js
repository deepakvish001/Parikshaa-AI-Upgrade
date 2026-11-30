const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the digits in s ('7' is worth 7).
function digitSum(s) {
  // TODO: your code here
  return 0;
}

// Return how many characters of s are letters (capital or small).
function letterCount(s) {
  // TODO: your code here
  return 0;
}

const s = data[0];
process.stdout.write(digitSum(s) + " " + letterCount(s) + "\n");
