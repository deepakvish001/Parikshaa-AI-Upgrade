const s = require("fs").readFileSync(0, "utf8").trim();

function keptBulbs(s) {
  const first = new Map();
  const last = new Map();
  for (let i = 0; i < s.length; i++) {
    if (!first.has(s[i])) first.set(s[i], i);
    last.set(s[i], i);
  }
  const kept = [];
  for (let i = 0; i < s.length; i++) {
    if (first.get(s[i]) === i || last.get(s[i]) === i) kept.push(s[i]);
  }
  return kept.join("");
}

console.log(keptBulbs(s));
