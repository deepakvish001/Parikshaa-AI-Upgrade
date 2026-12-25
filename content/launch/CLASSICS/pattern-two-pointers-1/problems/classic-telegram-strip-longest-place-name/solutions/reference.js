const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestName(s, words) {
  let best = "";
  for (const w of words) {
    let j = 0;
    for (let i = 0; i < s.length; i++) if (j < w.length && w[j] === s[i]) j++;
    if (j === w.length && (w.length > best.length || (w.length === best.length && w < best))) best = w;
  }
  return best || "-";
}

console.log(longestName(data[0], data.slice(2)));
