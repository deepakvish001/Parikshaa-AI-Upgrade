const lines = require("fs").readFileSync(0, "utf8").split("\n");

// 26 boxes, one per letter. Spaces are free, so they are skipped.
function countLetters(s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c >= 97 && c <= 122) cnt[c - 97]++;
  }
  return cnt;
}

const have = countLetters(lines[0]);
const t = Number(lines[1]);
const out = [];
for (let k = 0; k < t; k++) {
  const need = countLetters(lines[2 + k]);
  let extra = 0;
  for (let i = 0; i < 26; i++) if (need[i] > have[i]) extra += need[i] - have[i];
  out.push(extra === 0 ? "YES" : "NO " + extra);
}
process.stdout.write(out.join("\n") + "\n");
