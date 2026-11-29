const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the ASCII code of the character c (a string of length 1).
function codeOf(c) {
  // TODO: your code here
  return 0;
}

// Return 1..26 if c is a letter ('a' or 'A' is 1), else 0.
function alphabetPosition(c) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const c = data[1 + k];
  const pos = alphabetPosition(c);
  out.push(codeOf(c) + " " + (pos > 0 ? String(pos) : "-"));
}
process.stdout.write(out.join("\n") + "\n");
