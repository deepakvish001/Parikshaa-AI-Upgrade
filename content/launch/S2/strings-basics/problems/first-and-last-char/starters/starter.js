const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the first character of the word s.
function firstChar(s) {
  // TODO: your code here
  return "?";
}

// Return the last character of the word s.
function lastChar(s) {
  // TODO: your code here
  return "?";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const s = data[1 + k];
  out.push(firstChar(s) + " " + lastChar(s) + " " + s.length);
}
process.stdout.write(out.join("\n") + "\n");
