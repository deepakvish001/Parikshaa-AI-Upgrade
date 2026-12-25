const s = require("fs").readFileSync(0, "utf8").trim();

function shortestRow(s) {
  let i = 0, j = s.length - 1;
  while (i < j && s[i] === s[j]) {
    const c = s[i];
    while (i <= j && s[i] === c) i++;
    while (j >= i && s[j] === c) j--;
  }
  return j - i + 1;
}

console.log(shortestRow(s));
