const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function smallestPart(text, word) {
  const n = text.length, m = word.length;
  let start = -1, len = n + 1;
  let i = 0;
  while (i < n) {
    let j = 0;
    while (i < n) {
      if (text[i] === word[j]) {
        if (++j === m) break;
      }
      i++;
    }
    if (j < m) break;
    const end = i;
    j = m - 1;
    while (true) {
      if (text[i] === word[j]) {
        if (--j < 0) break;
      }
      i--;
    }
    if (end - i + 1 < len) {
      start = i;
      len = end - i + 1;
    }
    i++;
  }
  return start < 0 ? "-" : text.slice(start, start + len);
}

console.log(smallestPart(data[0], data[1]));
