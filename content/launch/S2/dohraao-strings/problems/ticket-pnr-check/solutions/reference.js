const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// The rules are checked in the order of the statement: length, then digits, then the checksum.
function checkPnr(s) {
  if (s.length !== 10) return "LENGTH";
  for (const c of s) {
    if (c < "0" || c > "9") return "NOT_DIGITS";
  }
  let total = 0;
  for (let k = 0; k < 9; k++) total += s.charCodeAt(k) - 48;
  if (total % 10 !== s.charCodeAt(9) - 48) return "CHECKSUM";
  return "VALID";
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) out.push(checkPnr(data[k]));
process.stdout.write(out.join("\n") + "\n");
