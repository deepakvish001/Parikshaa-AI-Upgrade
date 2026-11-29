const line = require("fs").readFileSync(0, "utf8").split("\n")[0];

// Two indices walk in from both ends; one mismatch is enough to say no.
function isPalindrome(w) {
  let i = 0;
  let j = w.length - 1;
  while (i < j) {
    if (w[i] !== w[j]) return false;
    i++;
    j--;
  }
  return true;
}

let best = "";
for (const w of line.split(" ")) {
  if (isPalindrome(w) && w.length > best.length) best = w;
}
console.log(best === "" ? "NONE" : best + " " + best.length);
