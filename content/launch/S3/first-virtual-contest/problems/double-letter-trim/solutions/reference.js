// answer = n - (blocks of equal neighbours in the circle)
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  let runs = 1;
  for (let i = 1; i < n; i++) if (s[i] !== s[i - 1]) runs++;
  if (runs > 1 && s[0] === s[n - 1]) runs--;
  out.push(String(n - runs));
}
process.stdout.write(out.join("\n") + "\n");
