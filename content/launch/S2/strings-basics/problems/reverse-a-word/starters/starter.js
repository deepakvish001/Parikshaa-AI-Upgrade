const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new string with the characters of s in the opposite order.
function reverseWord(s) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(reverseWord(data[1 + k]));
}
process.stdout.write(out.join("\n") + "\n");
