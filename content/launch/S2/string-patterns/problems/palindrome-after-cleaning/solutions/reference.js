const lines = require("fs").readFileSync(0, "utf8").split("\n");

// A letter of either case or a digit counts; spaces and punctuation do not.
function isAlnum(ch) {
  return (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || (ch >= "0" && ch <= "9");
}

// A capital moves down by the same gap as 'A' to 'a'; anything else stays.
function toLower(ch) {
  if (ch >= "A" && ch <= "Z") return String.fromCharCode(ch.charCodeAt(0) + 32);
  return ch;
}

// Two pointers: i from the left, j from the right. A side that stands on a character
// we ignore moves on alone. When both stand on letters or digits, compare them as small
// letters; a mismatch means NO, a match moves both inwards. No cleaned copy is built.
function isCleanPalindrome(line) {
  let i = 0;
  let j = line.length - 1;
  while (i < j) {
    if (!isAlnum(line[i])) {
      i++;
    } else if (!isAlnum(line[j])) {
      j--;
    } else {
      if (toLower(line[i]) !== toLower(line[j])) return false;
      i++;
      j--;
    }
  }
  return true;
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isCleanPalindrome(lines[1 + k].replace(/\r$/, "")) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
