const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  let odd = 0;
  for (let i = 0; i < n; i++) {
    // -3 % 2 is -1 in JavaScript, so test "!== 0", not "=== 1".
    if (Number(data[pos++]) % 2 !== 0) odd++;
  }
  out.push(odd >= 2 && odd % 2 === 0 ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
