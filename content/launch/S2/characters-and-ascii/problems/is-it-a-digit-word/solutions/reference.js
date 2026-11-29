const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isDigitChar(c) {
  return c >= "0" && c <= "9";
}

// Both groups are letters: 'a'..'z' and 'A'..'Z'.
function isLetterChar(c) {
  return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
}

// Count both kinds over the WHOLE word, then decide.
function kindOf(w) {
  let digits = 0;
  let letters = 0;
  for (const c of w) {
    if (isDigitChar(c)) digits++;
    else if (isLetterChar(c)) letters++;
  }
  if (digits === w.length) return "DIGITS";
  if (letters === w.length) return "LETTERS";
  return "MIXED";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(kindOf(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
