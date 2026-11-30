const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const A = "a".charCodeAt(0);

// 26 boxes: box 0 for 'a', box 25 for 'z'. The letter itself tells the box.
function countLetters(s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - A]++;
  return cnt;
}

const cnt = countLetters(data[0]);
const out = [];
for (let i = 0; i < 26; i++) {
  if (cnt[i] > 0) out.push(String.fromCharCode(A + i) + " " + cnt[i]);
}
process.stdout.write(out.join("\n") + "\n");
