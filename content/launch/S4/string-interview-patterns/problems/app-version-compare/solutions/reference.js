const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(tokens[0]);
// The digits of a part without leading zeros ("" means 0). Parts can have 30 digits, so they are
// compared as strings, never turned into numbers.
const strip = (p) => p.replace(/^0+/, "");
const out = [];
for (let t = 0; t < q; t++) {
  const pa = tokens[1 + 2 * t].split("."), pb = tokens[2 + 2 * t].split(".");
  let verdict = "=";
  for (let k = 0; k < Math.max(pa.length, pb.length); k++) {
    const x = k < pa.length ? strip(pa[k]) : "";
    const y = k < pb.length ? strip(pb[k]) : "";
    if (x !== y) {
      if (x.length !== y.length) verdict = x.length < y.length ? "<" : ">";
      else verdict = x < y ? "<" : ">";
      break;
    }
  }
  out.push(verdict);
}
process.stdout.write(out.join("\n") + "\n");
