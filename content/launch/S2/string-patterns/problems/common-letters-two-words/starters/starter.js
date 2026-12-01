const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Return every letter that is in both a and b, once each, in a-z order, like "ap".
// If no letter is in both words, return "NONE".
function commonLetters(a, b) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(commonLetters(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
