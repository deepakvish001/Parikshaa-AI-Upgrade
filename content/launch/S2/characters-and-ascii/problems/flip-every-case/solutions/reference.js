const line = require("fs").readFileSync(0, "utf8").split("\n")[0];

// Check the group first. Only letters change; everything else comes back as it is.
function flipLetter(c) {
  const code = c.charCodeAt(0);
  if (c >= "a" && c <= "z") return String.fromCharCode(code - 32);
  if (c >= "A" && c <= "Z") return String.fromCharCode(code + 32);
  return c;
}

function flipLine(s) {
  const res = [];
  for (const c of s) res.push(flipLetter(c));
  return res.join("");
}

process.stdout.write(flipLine(line) + "\n");
