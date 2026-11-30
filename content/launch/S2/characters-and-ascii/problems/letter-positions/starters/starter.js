const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the alphabet position of the letter c: 'a' or 'A' is 1, 'z' or 'Z' is 26.
function positionOf(c) {
  // TODO: your code here
  return 0;
}

// Return an array with positionOf every letter of s, in order.
function letterPositions(s) {
  const res = new Array(s.length).fill(0);
  // TODO: your code here
  return res;
}

process.stdout.write(letterPositions(data[0]).join(" ") + "\n");
