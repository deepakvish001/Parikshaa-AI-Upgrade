const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = data[1 + 2 * k], b = data[2 + 2 * k];   // Ravi's keys, Meena's keys
  let equal = false;
  // TODO: decide whether a and b leave the same final text
  out.push(equal ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
