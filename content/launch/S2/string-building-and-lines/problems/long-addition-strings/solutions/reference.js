const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// Add two numbers given as digit strings, from the right, with a carry.
// r holds the digits of the sum in reverse order; it is cut and reversed once at the end.
function addStrings(a, b) {
  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;
  const r = [];
  while (i >= 0 || j >= 0 || carry > 0) {
    let d = carry;
    if (i >= 0) d += a.charCodeAt(i--) - 48;
    if (j >= 0) d += b.charCodeAt(j--) - 48;
    r.push(String.fromCharCode(48 + (d % 10)));
    carry = Math.floor(d / 10);
  }
  while (r.length > 1 && r[r.length - 1] === "0") r.pop();
  return r.reverse().join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(addStrings(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
