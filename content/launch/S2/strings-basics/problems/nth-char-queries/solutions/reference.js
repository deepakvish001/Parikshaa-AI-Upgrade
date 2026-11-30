const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Position i counts from 1, so it lives in box i - 1. It exists only when 1 <= i <= n.
function nthChar(s, i) {
  const n = s.length;
  if (i < 1 || i > n) return "OUT";
  return s[i - 1];
}

const s = data[0];
const q = Number(data[1]);
const out = [];
for (let k = 0; k < q; k++) out.push(nthChar(s, Number(data[2 + k])));
process.stdout.write(out.join("\n") + "\n");
