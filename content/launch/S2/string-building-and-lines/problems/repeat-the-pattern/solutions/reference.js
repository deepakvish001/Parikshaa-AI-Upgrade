const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// k copies of w, with "-" before every copy except the first.
function repeatPattern(w, k) {
  const parts = [];
  for (let j = 0; j < k; j++) {
    if (j > 0) parts.push("-");
    parts.push(w);
  }
  return parts.join("");
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let q = 0; q < t; q++) {
  const w = data[pos], k = Number(data[pos + 1]);
  pos += 2;
  out.push(repeatPattern(w, k));
}
process.stdout.write(out.join("\n") + "\n");
