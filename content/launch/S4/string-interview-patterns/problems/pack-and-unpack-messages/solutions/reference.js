const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const q = Number(tokens[pos++]);
const out = [];
for (let t = 0; t < q; t++) {
  const kind = tokens[pos++];
  if (kind === "ENCODE") {
    const k = Number(tokens[pos++]);
    const parts = [];
    for (let x = 0; x < k; x++) {
      const w = tokens[pos++];
      parts.push(w.length + "#" + w);
    }
    out.push(parts.join(""));
  } else {
    const s = tokens[pos++];
    const words = [];
    let i = 0;
    while (i < s.length) {
      const j = s.indexOf("#", i); // the first '#' after i ends the length
      const length = Number(s.slice(i, j));
      words.push(s.slice(j + 1, j + 1 + length));
      i = j + 1 + length;
    }
    out.push(words.length + " " + words.join(" "));
  }
}
process.stdout.write(out.join("\n") + "\n");
