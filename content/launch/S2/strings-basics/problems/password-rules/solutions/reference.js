const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Only these 8 symbols count as special; - _ . do not.
function isSpecial(ch) {
  const specials = "!@#$%^&*";
  for (const c of specials) {
    if (c === ch) return true;
  }
  return false;
}

function checkPassword(p) {
  const n = p.length;
  let hasUpper = false, hasLower = false, hasDigit = false, hasSpecial = false;
  for (const ch of p) {
    if (ch >= "A" && ch <= "Z") hasUpper = true;
    else if (ch >= "a" && ch <= "z") hasLower = true;
    else if (ch >= "0" && ch <= "9") hasDigit = true;
    else if (isSpecial(ch)) hasSpecial = true;
  }
  if (n < 8) return "SHORT";
  if (!hasUpper) return "NO_UPPER";
  if (!hasLower) return "NO_LOWER";
  if (!hasDigit) return "NO_DIGIT";
  if (!hasSpecial) return "NO_SPECIAL";
  return "STRONG";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(checkPassword(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
