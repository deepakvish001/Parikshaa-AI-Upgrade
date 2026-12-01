const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isPlainInt32(tok) {
  // TODO: return true if tok is a valid 32-bit signed integer written plainly.
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) out.push(isPlainInt32(data[k]) ? "YES" : "NO");
process.stdout.write(out.join("\n") + "\n");
