const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const cnt = new Map();   // member id -> in how many registers it appears
for (let r = 0; r < 3; r++) {
  const k = data[pos++];
  const once = new Set(data.slice(pos, pos + k));   // each register counts an id once
  pos += k;
  for (const x of once) cnt.set(x, (cnt.get(x) || 0) + 1);
}
const ans = [];
for (const [x, c] of cnt) if (c >= 2) ans.push(x);
ans.sort((p, q) => p - q);
let out = ans.length + "\n";
if (ans.length) out += ans.join(" ") + "\n";
process.stdout.write(out);
