const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const good = new Array(26).fill(false); // good[i] is true when letter 'A' + i looks the same in a mirror
for (const c of "AHIMOTUVWXY") good[c.charCodeAt(0) - 65] = true;

function isPalindrome(w) {
  let i = 0, j = w.length - 1;
  while (i < j) {
    if (w[i] !== w[j]) return false;
    i++;
    j--;
  }
  return true;
}

function allMirrorLetters(w) {
  for (let i = 0; i < w.length; i++) if (!good[w.charCodeAt(i) - 65]) return false;
  return true;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const w = data[k];
  out.push(!isPalindrome(w) ? "NO" : allMirrorLetters(w) ? "MIRROR" : "PALINDROME");
}
process.stdout.write(out.join("\n") + "\n");
