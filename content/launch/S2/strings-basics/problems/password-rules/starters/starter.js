const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return "STRONG", or the first rule that fails, in this order:
// "SHORT", "NO_UPPER", "NO_LOWER", "NO_DIGIT", "NO_SPECIAL".
// Only the 8 symbols !@#$%^&* count as special.
function checkPassword(p) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(checkPassword(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
