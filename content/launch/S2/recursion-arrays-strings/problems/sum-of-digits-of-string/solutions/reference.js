const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// s is passed as it is: no copy and no substring, only the index i moves.
function digitSum(s, i) {
  // Base case: past the last character, nothing is left to add.
  if (i === s.length) return 0;
  // One character to one digit: '7' - '0' = 7. Never the character code itself.
  const digit = s.charCodeAt(i) - 48;
  // Leap of faith: digitSum(s, i + 1) is the sum of s[i+1..].
  return digit + digitSum(s, i + 1);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(digitSum(data[1 + k], 0)));
}
process.stdout.write(out.join("\n") + "\n");
