const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// True if s[i .. j] reads the same both ways. Strings are not copied: only i and j change.
function isPal(s, i, j) {
  // Base case: i >= j, zero or one letter is left, and that is always a palindrome.
  if (i >= j) return true;
  if (s[i] !== s[j]) return false;
  // Leap of faith: the outer pair matches, so the answer is the answer for the inside part.
  return isPal(s, i + 1, j - 1);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + k];
  out.push(isPal(w, 0, w.length - 1) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
