const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function shortestRow(s) {
  let total = 0;
  let stuck = true;
  for (let i = 0; i < s.length; i++) {
    total = (total + (s[i] === "M" ? 1 : 2)) % 3;
    if (i > 0 && s[i] === s[i - 1]) stuck = false;
  }
  if (stuck) return s.length;
  return total === 0 ? 2 : 1;
}

console.log(data.slice(1).map(shortestRow).join("\n"));
