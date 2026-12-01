const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isPlainInt32(tok) {
  const hasSign = tok[0] === "+" || tok[0] === "-";
  const digits = tok.slice(hasSign ? 1 : 0);
  if (!/^[0-9]+$/.test(digits)) return false; // empty, or a character that is not a digit
  if (digits[0] === "0" && (digits.length > 1 || hasSign)) return false; // leading or signed zero
  if (digits.length > 10) return false; // from here the value is exact in a JavaScript number
  const limit = tok[0] === "-" ? 2147483648 : 2147483647;
  return Number(digits) <= limit;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) out.push(isPlainInt32(data[k]) ? "YES" : "NO");
process.stdout.write(out.join("\n") + "\n");
