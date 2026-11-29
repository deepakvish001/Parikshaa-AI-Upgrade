const lines = require("fs").readFileSync(0, "utf8").split("\n");

// A word is a number only if every character is a digit: "a12" and "12b" are not.
function isNumber(w) {
  for (const ch of w) {
    if (ch < "0" || ch > "9") return false;
  }
  return true;
}

// The total can pass 2^53, where a plain Number stops being exact, so it is a BigInt.
function lineTotal(line) {
  let total = 0n;
  for (const w of line.split(" ")) {
    if (w.length > 0 && isNumber(w)) total += BigInt(w);
  }
  return total;
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(lineTotal(lines[1 + k].replace(/\r$/, "")).toString());
process.stdout.write(out.join("\n") + "\n");
