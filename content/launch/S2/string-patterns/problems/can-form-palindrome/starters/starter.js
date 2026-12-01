const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// If the letters of w can be rearranged into a palindrome, return the smallest such
// palindrome in dictionary order. If they cannot, return "".
function smallestPalindrome(w) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const p = smallestPalindrome(data[1 + k]);
  out.push(p === "" ? "NO" : "YES " + p);
}
process.stdout.write(out.join("\n") + "\n");
