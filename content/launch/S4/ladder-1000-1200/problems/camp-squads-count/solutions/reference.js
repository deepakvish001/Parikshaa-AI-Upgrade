const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]), x = Number(data[pos++]);
  const s = new Array(n);
  for (let i = 0; i < n; i++) s[i] = Number(data[pos++]);
  s.sort((a, b) => b - a); // numbers, strongest first
  // size * v stays under about 2 * 10^14, and x is at most 10^15: exact in a JS number.
  let squads = 0, size = 0;
  for (let i = 0; i < n; i++) {
    size++;
    if (size * s[i] >= x) {
      squads++;
      size = 0;
    }
  }
  out.push(squads);
}
process.stdout.write(out.join("\n") + "\n");
