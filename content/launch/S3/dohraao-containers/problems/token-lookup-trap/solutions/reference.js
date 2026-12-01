// box: token name -> count. A key stays only while its count is at least 1, so box.size is the
// number of kinds. box.get(t) is undefined for a missing key, so read it with ?? 0.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const box = new Map();
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "kinds") {
    out.push(String(box.size));
    continue;
  }
  const t = data[p++];
  if (cmd === "ask") {
    out.push(String(box.get(t) ?? 0));
    continue;
  }
  const x = Number(data[p++]);
  const have = box.get(t) ?? 0;
  if (cmd === "give") box.set(t, have + x);
  else {
    const got = Math.min(have, x);
    if (have - got === 0) box.delete(t);
    else box.set(t, have - got);
    out.push(String(got));
  }
}
process.stdout.write(out.join("\n") + "\n");
