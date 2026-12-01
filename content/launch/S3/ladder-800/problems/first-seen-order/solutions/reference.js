// A Map keeps its keys in insertion order, so its keys are already in first-can order.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const cnt = new Map();
  for (let i = 0; i < n; i++) {
    const x = Number(data[pos++]);
    cnt.set(x, (cnt.get(x) || 0) + 1);
  }
  out.push(String(cnt.size));
  out.push([...cnt.keys()].join(" "));
  out.push([...cnt.values()].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
