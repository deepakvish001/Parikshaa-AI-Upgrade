const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = [];
for (let j = 0; j < q; j++) {
  const s = data[1 + 2 * j], t = data[2 + 2 * j];
  const fwd = new Map(), back = new Map();
  let ok = true;
  for (let i = 0; i < s.length && ok; i++) {
    const a = s[i], b = t[i];
    if ((fwd.has(a) && fwd.get(a) !== b) || (back.has(b) && back.get(b) !== a)) ok = false;
    fwd.set(a, b);
    back.set(b, a);
  }
  out.push(ok ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
