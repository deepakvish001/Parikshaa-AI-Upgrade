let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

const A = "a".charCodeAt(0);
const CAP_A = "A".charCodeAt(0);

// Return 26 counts: box i counts the letter 'a' + i, small or capital. Skip everything that is not a letter.
function letterCounts(s) {
  const cnt = new Array(26).fill(0);
  // TODO: your code here
  return cnt;
}

// Return the box with the biggest count (the earlier box on a tie), or -1 if every box is 0.
function bestIndex(cnt) {
  // TODO: your code here
  return -1;
}

const cnt = letterCounts(s);
const b = bestIndex(cnt);
process.stdout.write(b === -1 ? "NONE\n" : String.fromCharCode(A + b) + " " + cnt[b] + "\n");
