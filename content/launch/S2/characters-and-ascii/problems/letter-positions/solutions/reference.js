const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Each group counts from its own first letter: 'a' or 'A' is 1, 'z' or 'Z' is 26.
function positionOf(c) {
  const code = c.charCodeAt(0);
  if (c >= "a" && c <= "z") return code - "a".charCodeAt(0) + 1;
  return code - "A".charCodeAt(0) + 1;
}

function letterPositions(s) {
  const res = [];
  for (const c of s) res.push(positionOf(c));
  return res;
}

process.stdout.write(letterPositions(data[0]).join(" ") + "\n");
