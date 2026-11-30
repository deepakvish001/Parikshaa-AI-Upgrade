const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Return true if line reads the same both ways when you keep only letters and digits
// and treat a capital and its small letter as equal. Spaces and punctuation are ignored.
function isCleanPalindrome(line) {
  // TODO: your code here
  return false;
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isCleanPalindrome(lines[1 + k].replace(/\r$/, "")) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
