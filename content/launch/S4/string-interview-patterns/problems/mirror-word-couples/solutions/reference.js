const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
// 1 word per line; a blank line is the empty word (so read lines, not tokens)
const words = [];
for (let i = 1; i <= n; i++) words.push((lines[i] === undefined ? "" : lines[i]).replace(/\r$/, ""));
const count = new Map();
for (const w of words) count.set(w, (count.get(w) || 0) + 1);

// Is s[a..b] a mirror word? (empty when a > b: yes)
function isMirror(s, a, b) {
  while (a < b) {
    if (s[a] !== s[b]) return false;
    a++;
    b--;
  }
  return true;
}

let total = 0; // at most about 4 * 10^10: a JS number holds it exactly
for (const w of words) {
  const L = w.length;
  const back = w.split("").reverse().join("");
  // w on the LEFT: w = x + rest with rest a mirror word; the partner on the right is reverse(x)
  for (let k = 0; k <= L; k++) {
    if (isMirror(w, k, L - 1)) {
      const c = count.get(back.slice(L - k));
      if (c !== undefined) total += c;
    }
  }
  // w on the RIGHT, partner strictly shorter: w = head + y with head a mirror word (not empty)
  for (let m = 1; m <= L; m++) {
    if (isMirror(w, 0, m - 1)) {
      const c = count.get(back.slice(0, L - m));
      if (c !== undefined) total += c;
    }
  }
  if (w === back) total -= 1;
}
console.log(String(total));
