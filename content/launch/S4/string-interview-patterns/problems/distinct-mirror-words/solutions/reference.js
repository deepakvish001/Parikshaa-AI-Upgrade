const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// seen: every different mirror word found so far. It stays "closed": if a word of length 3 or more
// is in seen, the word without its first and last letter is in seen too.
const seen = new Set();
for (let c = 0; c < 2 * n - 1; c++) {
  // centre c: a letter (c even) or the gap between 2 letters (c odd)
  let l = Math.floor(c / 2);
  let r = l + (c % 2);
  while (l >= 0 && r < n && s[l] === s[r]) {
    l--;
    r++;
  }
  l++;
  r--;
  // s[l..r] is the longest mirror word at this centre (none when l > r).
  // Walk inwards; once a word is already in seen, all the shorter ones inside it are too.
  while (l <= r) {
    const p = s.slice(l, r + 1);
    if (seen.has(p)) break;
    seen.add(p);
    l++;
    r--;
  }
}
console.log(seen.size);
