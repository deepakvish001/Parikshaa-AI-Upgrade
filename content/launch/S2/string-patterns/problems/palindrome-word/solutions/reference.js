const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// i walks in from the left, j from the right. They stop when they meet in the middle.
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

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isPalindrome(data[1 + k]) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
