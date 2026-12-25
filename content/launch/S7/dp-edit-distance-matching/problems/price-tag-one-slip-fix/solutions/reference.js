const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fixTag(s, t) {
  const n = s.length, m = t.length;
  let i = 0;
  while (i < n && i < m && s[i] === t[i]) i++;
  if (s === t) return "SAME";
  if (n === m && s.slice(i + 1) === t.slice(i + 1)) return "CHANGE";
  if (n + 1 === m && s.slice(i) === t.slice(i + 1)) return "ADD";
  if (n === m + 1 && s.slice(i + 1) === t.slice(i)) return "REMOVE";
  return "NO";
}

console.log(fixTag(words[0], words[1]));
