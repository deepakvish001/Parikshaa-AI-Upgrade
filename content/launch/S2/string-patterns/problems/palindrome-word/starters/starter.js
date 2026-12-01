const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if w reads the same from left to right and from right to left.
function isPalindrome(w) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isPalindrome(data[1 + k]) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
