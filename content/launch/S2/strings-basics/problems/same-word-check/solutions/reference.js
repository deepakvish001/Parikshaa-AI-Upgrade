const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// In JavaScript, === on two strings compares their text.
function sameWord(a, b) {
  return a === b;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(sameWord(data[1 + 2 * k], data[2 + 2 * k]) ? "SAME" : "DIFFERENT");
}
process.stdout.write(out.join("\n") + "\n");
