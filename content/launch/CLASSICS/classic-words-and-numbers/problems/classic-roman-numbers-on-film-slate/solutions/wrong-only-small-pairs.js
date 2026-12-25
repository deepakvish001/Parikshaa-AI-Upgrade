const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const worth = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

// A number becomes a numeral and a numeral becomes a number, returned as a string.
function convert(token) {
  if (token[0] >= "0" && token[0] <= "9") {
    let left = Number(token);
    const table = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let out = "";
    for (const [value, letters] of table) {
      while (left >= value) {
        out += letters;
        left -= value;
      }
    }
    return out;
  }
  let total = 0;
  for (let i = 0; i < token.length; i++) {
    if (i + 1 < token.length && worth[token[i]] < 100 && worth[token[i]] < worth[token[i + 1]]) total -= worth[token[i]];
    else total += worth[token[i]];
  }
  return String(total);
}

console.log(data.slice(1, 1 + Number(data[0])).map(convert).join("\n"));
