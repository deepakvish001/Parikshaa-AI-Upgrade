const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Wrong: stores n in a normal JS Number. Above 2^53 (about 9 * 10^15) a Number
// cannot hold every integer, so big n is rounded on input and its last bits are wrong.
function toBinary(n, bits) {
  if (n >= 2) toBinary(Math.floor(n / 2), bits);
  bits.push(String(n % 2));
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const bits = [];
  toBinary(Number(data[1 + k]), bits);
  out.push(bits.join(""));
}
process.stdout.write(out.join("\n") + "\n");
