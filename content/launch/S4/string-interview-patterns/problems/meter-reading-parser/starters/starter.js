const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let t = 1; t <= n; t++) {
  const line = lines[t]; // the whole slip line, spaces included
  let ans = 0;
  // TODO: skip the leading spaces, read an optional sign and the digits, clamp to 32 bits
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
