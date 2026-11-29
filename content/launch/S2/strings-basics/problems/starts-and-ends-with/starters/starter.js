const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if the word w starts with the piece p.
function startsWith(w, p) {
  // TODO: your code here
  return false;
}

// Return true if the word w ends with the piece p.
function endsWith(w, p) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + 2 * k], p = data[2 + 2 * k];
  const a = startsWith(w, p), b = endsWith(w, p);
  out.push(a && b ? "BOTH" : a ? "START" : b ? "END" : "NONE");
}
process.stdout.write(out.join("\n") + "\n");
