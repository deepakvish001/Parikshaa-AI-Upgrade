const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The first character is always at index 0.
function firstChar(s) {
  return s[0];
}

// The last character is at index length - 1, not length.
function lastChar(s) {
  return s[s.length - 1];
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const s = data[1 + k];
  out.push(firstChar(s) + " " + lastChar(s) + " " + s.length);
}
process.stdout.write(out.join("\n") + "\n");
