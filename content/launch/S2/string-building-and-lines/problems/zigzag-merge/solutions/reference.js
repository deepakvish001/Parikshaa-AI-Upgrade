const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w !== "");

// a[0] b[0] a[1] b[1] ... while both words have letters, then the rest of the longer word.
function zigzagMerge(a, b) {
  const m = Math.min(a.length, b.length);
  const parts = [];
  for (let i = 0; i < m; i++) {
    parts.push(a[i]);
    parts.push(b[i]);
  }
  parts.push(a.slice(m));
  parts.push(b.slice(m));
  return parts.join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(zigzagMerge(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
