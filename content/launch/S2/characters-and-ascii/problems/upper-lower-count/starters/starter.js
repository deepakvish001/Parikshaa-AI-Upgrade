let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

// Return 0 for a capital letter, 1 for a small letter, 2 for a digit, 3 for anything else.
function groupOf(c) {
  // TODO: your code here
  return 3;
}

// Return 4 counts: capitals, small letters, digits, others.
function countGroups(s) {
  const cnt = [0, 0, 0, 0];
  // TODO: your code here
  return cnt;
}

process.stdout.write(countGroups(s).join(" ") + "\n");
