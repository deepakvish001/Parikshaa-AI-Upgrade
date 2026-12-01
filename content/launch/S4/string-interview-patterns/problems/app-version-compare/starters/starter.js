const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(tokens[0]);
const out = [];
for (let t = 0; t < q; t++) {
  const a = tokens[1 + 2 * t], b = tokens[2 + 2 * t];
  let verdict = "=";
  // TODO: compare a and b part by part and set verdict to "<", "=" or ">"
  out.push(verdict);
}
process.stdout.write(out.join("\n") + "\n");
