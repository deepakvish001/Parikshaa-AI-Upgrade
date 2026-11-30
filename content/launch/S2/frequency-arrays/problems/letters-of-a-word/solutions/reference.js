const word = require("fs").readFileSync(0, "utf8").trim();

// 26 boxes: box 0 is 'a', box 25 is 'z'. A letter's box is its code minus the code of 'a'.
function countLetters(word) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < word.length; i++) {
    const k = word.charCodeAt(i) - "a".charCodeAt(0);
    cnt[k]++;
  }
  return cnt;
}

const cnt = countLetters(word);
const out = [];
for (let k = 0; k < 26; k++) {
  if (cnt[k] > 0) out.push(String.fromCharCode("a".charCodeAt(0) + k) + " " + cnt[k]);
}
process.stdout.write(out.join("\n") + "\n");
