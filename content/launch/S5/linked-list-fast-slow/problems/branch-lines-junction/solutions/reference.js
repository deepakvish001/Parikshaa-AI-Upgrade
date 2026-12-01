const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the station after station i; 0 means the line ends.
// pa walks line A and then line B; pb walks line B and then line A.
// Both walk lenA + lenB stations in total, so they reach the junction (or the end) together.
function firstCommon(nxt, a, b) {
  let pa = a;
  let pb = b;
  while (pa !== pb) {
    pa = pa !== 0 ? nxt[pa] : b;
    pb = pb !== 0 ? nxt[pb] : a;
  }
  return pa === 0 ? -1 : pa;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const a = Number(data[pos++]);
  const b = Number(data[pos++]);
  // The station codes are read but never compared: two stations can share a code.
  pos += n;
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = Number(data[pos++]);
  out.push(String(firstCommon(nxt, a, b)));
}
process.stdout.write(out.join("\n") + "\n");
