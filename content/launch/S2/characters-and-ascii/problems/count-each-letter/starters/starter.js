const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const A = "a".charCodeAt(0);

// Return 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
function countLetters(s) {
  const cnt = new Array(26).fill(0);
  // TODO: your code here
  return cnt;
}

const cnt = countLetters(data[0]);
const out = [];
for (let i = 0; i < 26; i++) {
  if (cnt[i] > 0) out.push(String.fromCharCode(A + i) + " " + cnt[i]);
}
process.stdout.write(out.join("\n") + "\n");
