const s = require("fs").readFileSync(0, "utf8").trim();

function cardToRemove(s) {
  const mirror = (a, b) => {
    while (a < b) {
      if (s[a] !== s[b]) return false;
      a++;
      b--;
    }
    return true;
  };
  let i = 0, j = s.length - 1;
  while (i < j && s[i] === s[j]) {
    i++;
    j--;
  }
  if (i >= j) return 0;
  if (mirror(i + 1, j)) return i + 1;
  if (mirror(i, j - 1)) return j + 1;
  return -1;
}

console.log(cardToRemove(s));
