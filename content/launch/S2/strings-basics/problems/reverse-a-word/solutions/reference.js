const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk from the last index n - 1 down to index 0 and add each character to a new string.
function reverseWord(s) {
  const n = s.length;
  let r = "";
  for (let i = n - 1; i >= 0; i--) {
    r += s[i];
  }
  return r;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(reverseWord(data[1 + k]));
}
process.stdout.write(out.join("\n") + "\n");
