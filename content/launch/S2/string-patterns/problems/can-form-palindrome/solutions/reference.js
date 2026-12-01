const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Count the letters in 26 boxes. A palindrome pairs every letter with its mirror, so at
// most one letter may have an odd count (it goes in the middle). If more are odd, return "".
// The smallest palindrome puts the small letters first: the left half is a..z, each letter
// cnt / 2 times, then the odd letter, then the left half reversed.
function smallestPalindrome(w) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < w.length; i++) cnt[w.charCodeAt(i) - 97]++;
  let odd = 0;
  for (let c = 0; c < 26; c++) if (cnt[c] % 2 === 1) odd++;
  if (odd > 1) return "";
  let left = "";
  let mid = "";
  for (let c = 0; c < 26; c++) {
    if (cnt[c] % 2 === 1) mid = String.fromCharCode(97 + c);
    const half = Math.floor(cnt[c] / 2);
    if (half > 0) left += String.fromCharCode(97 + c).repeat(half);
  }
  return left + mid + left.split("").reverse().join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const p = smallestPalindrome(data[1 + k]);
  out.push(p === "" ? "NO" : "YES " + p);
}
process.stdout.write(out.join("\n") + "\n");
