const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the middle character of s (odd length) or the two middle characters (even length).
function middlePart(s) {
  // TODO: your code here
  return "?";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(middlePart(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
