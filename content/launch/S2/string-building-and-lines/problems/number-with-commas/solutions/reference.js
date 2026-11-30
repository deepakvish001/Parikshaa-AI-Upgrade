const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// Write x (a BigInt) with a comma before every group of 3 digits, counted from the right.
function withCommas(x) {
  let s = x.toString();
  let sign = "";
  if (s[0] === "-") {
    sign = "-";
    s = s.slice(1);
  }
  const size = s.length;
  const parts = [sign];
  for (let i = 0; i < size; i++) {
    if (i > 0 && (size - i) % 3 === 0) parts.push(",");
    parts.push(s[i]);
  }
  return parts.join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(withCommas(BigInt(data[1 + k])));
}
process.stdout.write(out.join("\n") + "\n");
