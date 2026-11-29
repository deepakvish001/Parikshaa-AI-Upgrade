const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// < on two strings compares by UTF-16 codes, which for English letters are the ASCII codes.
function firstInOrder(a, b) {
  if (a < b) return a;
  if (b < a) return b;
  return "EQUAL";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(firstInOrder(data[1 + 2 * k], data[2 + 2 * k]));
process.stdout.write(out.join("\n") + "\n");
