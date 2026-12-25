const s = require("fs").readFileSync(0, "utf8").trim();

function shortLabel(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    let j = i + 1;
    while (j < s.length && j - i < 9 && s[j].toLowerCase() === s[i].toLowerCase()) j++;
    const length = j - i;
    out.push(length < 3 ? s[i].repeat(length) : length + s[i]);
    i = j;
  }
  return out.join("");
}

console.log(shortLabel(s));
