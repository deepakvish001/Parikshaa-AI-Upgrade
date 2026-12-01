const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const q = Number(tokens[pos++]);
const out = [];
for (let t = 0; t < q; t++) {
  const kind = tokens[pos++];
  if (kind === "ENCODE") {
    const k = Number(tokens[pos++]);
    const words = tokens.slice(pos, pos + k);
    pos += k;
    // TODO: pack the words as <length>#<word> and push the packed string to out
  } else {
    const s = tokens[pos++];
    // TODO: unpack s and push "<count> <word> <word> ..." to out
  }
}
process.stdout.write(out.join("\n") + "\n");
