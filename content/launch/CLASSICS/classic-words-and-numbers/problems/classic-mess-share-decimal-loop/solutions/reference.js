const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a / b as a decimal string, the repeating part in brackets. b is not 0.
function toDecimal(a, b) {
  const sign = a !== 0 && a < 0 !== b < 0 ? "-" : "";
  a = Math.abs(a);
  b = Math.abs(b);
  let rest = a % b;
  const head = sign + String((a - rest) / b);
  if (rest === 0) return head;
  const seen = new Int32Array(b).fill(-1);
  const digits = [];
  while (rest !== 0 && seen[rest] < 0) {
    seen[rest] = digits.length;
    rest *= 10;
    digits.push(Math.floor(rest / b));
    rest %= b;
  }
  if (rest === 0) return head + "." + digits.join("");
  const start = seen[rest];
  return head + "." + digits.slice(0, start).join("") + "(" + digits.slice(start).join("") + ")";
}

console.log(toDecimal(data[0], data[1]));
