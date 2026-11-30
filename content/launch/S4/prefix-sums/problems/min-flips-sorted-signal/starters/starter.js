const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest repaints that turn s (n lights, '0' red, '1' green) into 0...01...1.
function solve(n, s) {
  // TODO
  return 0;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  out.push(solve(n, s));
}
process.stdout.write(out.join("\n") + "\n");
