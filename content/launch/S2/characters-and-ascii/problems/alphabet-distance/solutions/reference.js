const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// Steps forward from a to b on a circle of 26 letters; + 26 keeps the difference from going negative.
function forwardDistance(a, b) {
  const pa = a.charCodeAt(0) - A;
  const pb = b.charCodeAt(0) - A;
  return (pb - pa + 26) % 26;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(forwardDistance(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
