const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Return the i-th character of s as a string, counting from 1,
// or "OUT" if there is no i-th character.
function nthChar(s, i) {
  // TODO: your code here
  return "";
}

const s = data[0];
const q = Number(data[1]);
const out = [];
for (let k = 0; k < q; k++) out.push(nthChar(s, Number(data[2 + k])));
process.stdout.write(out.join("\n") + "\n");
