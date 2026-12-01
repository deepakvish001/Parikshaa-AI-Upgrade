// level + v stays below 4 * 10^9 and the spill total below 10^14, both far under
// 2^53, so plain numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const cap = Number(data[1]);
let level = Number(data[2]);
const ev = [];
for (let i = 0; i < n; i++) {
  ev.push({ t: Number(data[3 + 3 * i]), idx: i, kind: data[4 + 3 * i], v: Number(data[5 + 3 * i]) });
}
ev.sort((a, b) => (a.t !== b.t ? a.t - b.t : a.idx - b.idx));
let spilled = 0;
const out = [];
for (const e of ev) {
  if (e.kind === "IN") {
    level += e.v;
    if (level > cap) {
      spilled += level - cap;
      level = cap;
    }
  } else {
    level -= e.v;
    if (level < 0) level = 0;
  }
  out.push(String(level));
}
out.push(String(spilled));
process.stdout.write(out.join("\n") + "\n");
