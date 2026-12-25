const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a + b without using + or - .
function addFares(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a ^= b;
    b = carry;
  }
  return a;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(addFares(data[2 * k + 1], data[2 * k + 2]));
console.log(out.join("\n"));
