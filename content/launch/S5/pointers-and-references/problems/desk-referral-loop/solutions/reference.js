const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form.
function firstRepeat(nxt, s) {
  const seen = new Uint8Array(nxt.length); // a fresh array for every visit
  let cur = s;
  while (cur !== 0) {
    if (seen[cur]) return cur;
    seen[cur] = 1;
    cur = nxt[cur];
  }
  return -1;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], s = data[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = data[pos++];
  out.push(String(firstRepeat(nxt, s)));
}
process.stdout.write(out.join("\n") + "\n");
