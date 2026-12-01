const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every character is stored as a number: its ASCII code.
function codeOf(c) {
  return c.charCodeAt(0);
}

// 1 for 'a' or 'A', up to 26 for 'z' or 'Z'. 0 means c is not a letter.
function alphabetPosition(c) {
  const code = c.charCodeAt(0);
  if (c >= "a" && c <= "z") return code - "a".charCodeAt(0) + 1;
  if (c >= "A" && c <= "Z") return code - "A".charCodeAt(0) + 1;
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
