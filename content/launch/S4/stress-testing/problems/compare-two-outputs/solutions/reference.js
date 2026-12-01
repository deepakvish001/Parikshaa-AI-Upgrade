const lines = require("fs").readFileSync(0, "utf8").split("\n");
// Only spaces at the END of a line are ignored. Leading and inner spaces count.
const clean = (s) => s.replace(/ +$/, "");
const show = (s) => (s === null ? "missing" : "[" + s + "]");
let pos = 0;
const tests = parseInt(lines[pos++], 10);
let out = "ALL MATCH\n";
outer: for (let t = 1; t <= tests; t++) {
  const a = parseInt(lines[pos++], 10);
  const brute = lines.slice(pos, pos + a);
  pos += a;
  const b = parseInt(lines[pos++], 10);
  const fast = lines.slice(pos, pos + b);
  pos += b;
  for (let j = 0; j < Math.max(a, b); j++) {
    const x = j < a ? clean(brute[j]) : null;
    const y = j < b ? clean(fast[j]) : null;
    if (x !== y) {
      out = `DIFF test ${t} line ${j + 1}\nbrute: ${show(x)}\nfast: ${show(y)}\n`;
      break outer;
    }
  }
}
process.stdout.write(out);
