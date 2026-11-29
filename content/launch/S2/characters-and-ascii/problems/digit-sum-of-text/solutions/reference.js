const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The digit character c is worth c - '0', not its code.
function digitSum(s) {
  let total = 0;
  for (const c of s) {
    if (c >= "0" && c <= "9") total += c.charCodeAt(0) - "0".charCodeAt(0);
  }
  return total;
}

function letterCount(s) {
  let count = 0;
  for (const c of s) {
    if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z")) count++;
  }
  return count;
}

const s = data[0];
process.stdout.write(digitSum(s) + " " + letterCount(s) + "\n");
