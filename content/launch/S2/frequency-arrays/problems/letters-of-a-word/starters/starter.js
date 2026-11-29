const word = require("fs").readFileSync(0, "utf8").trim();

// Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
function countLetters(word) {
  const cnt = new Array(26).fill(0);
  // TODO: your code here
  return cnt;
}

const cnt = countLetters(word);
const out = [];
for (let k = 0; k < 26; k++) {
  if (cnt[k] > 0) out.push(String.fromCharCode("a".charCodeAt(0) + k) + " " + cnt[k]);
}
process.stdout.write(out.join("\n") + "\n");
