const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  // The number stays a string: Number() would round it, and it can have 10^5 digits.
  const num = data[pos++];
  const k = Number(data[pos++]);
  let s = 0;
  for (let i = 0; i < num.length; i++) s += num.charCodeAt(i) - 48;
  const r = s % k;
  out.push(String(Math.min(r, k - r)));
}
process.stdout.write(out.join("\n") + "\n");
