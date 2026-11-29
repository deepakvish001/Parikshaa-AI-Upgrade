const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isDigitChar(c) { return c >= "0" && c <= "9"; }

function isUpperChar(c) { return c >= "A" && c <= "Z"; }

// Rule 1 first: exactly 7 characters. Only then is it safe to read s[0] to s[6].
function isValidRoll(s) {
  if (s.length !== 7) return false;
  for (let i = 0; i < 7; i++) {
    const ok = i === 2 || i === 3 ? isUpperChar(s[i]) : isDigitChar(s[i]);
    if (!ok) return false;
  }
  return true;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(isValidRoll(data[1 + k]) ? "VALID" : "INVALID");
process.stdout.write(out.join("\n") + "\n");
