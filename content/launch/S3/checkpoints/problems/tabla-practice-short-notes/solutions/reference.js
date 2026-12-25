const s = require("fs").readFileSync(0, "utf8").trim();

// Return the shortened string.
function writeShort(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    const length = j - i;
    out.push(length >= 3 ? s[i] + length : s.slice(i, j));
    i = j;
  }
  return out.join("");
}

console.log(writeShort(s));
