const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if c is one of '0'..'9'.
function isDigitChar(c) {
  // TODO: your code here
  return false;
}

// Return true if c is a letter, small or capital.
function isLetterChar(c) {
  // TODO: your code here
  return false;
}

// Return "DIGITS", "LETTERS" or "MIXED" for the word w.
function kindOf(w) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(kindOf(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
