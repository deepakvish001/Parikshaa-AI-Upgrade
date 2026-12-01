const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if s is a valid roll number: exactly 7 characters, 2 digits,
// 2 capital letters, then 3 digits. Else return false.
function isValidRoll(s) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(isValidRoll(data[1 + k]) ? "VALID" : "INVALID");
process.stdout.write(out.join("\n") + "\n");
