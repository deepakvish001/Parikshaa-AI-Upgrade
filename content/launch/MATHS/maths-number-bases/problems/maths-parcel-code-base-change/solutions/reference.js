const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// code is written in base a. Return the same number written in base b.
function changeBase(code, a, b) {
  let value = 0;
  for (const ch of code) value = value * a + DIGITS.indexOf(ch);
  let out = "";
  while (value > 0) {
    const d = value % b;
    out = DIGITS[d] + out;
    value = (value - d) / b;
  }
  return out || "0";
}

const lines = [];
for (let i = 0; i < Number(data[0]); i++) {
  lines.push(changeBase(data[3 * i + 3], Number(data[3 * i + 1]), Number(data[3 * i + 2])));
}
console.log(lines.join("\n"));
