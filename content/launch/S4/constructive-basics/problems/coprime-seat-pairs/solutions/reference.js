const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
function gcdOf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[1 + 3 * tc]), x = Number(data[2 + 3 * tc]), y = Number(data[3 + 3 * tc]);
  // The friends' team must be coprime and made of 1 odd and 1 even token.
  if (gcdOf(x, y) !== 1 || (x + y) % 2 === 0) {
    out.push("-1");
    continue;
  }
  const a = Math.min(x, y), b = Math.max(x, y);
  const used = new Uint8Array(2 * n + 2);
  used[x] = used[y] = 1;
  out.push(x + " " + y);
  if (a % 2 === 0) {
    // Token 1 is coprime to everything: team it with b + 1 to fix the 2 odd blocks.
    used[1] = used[b + 1] = 1;
    out.push("1 " + (b + 1));
  }
  let prev = 0;
  for (let v = 1; v <= 2 * n; v++) {
    if (used[v]) continue;
    if (prev === 0) prev = v;
    else {
      out.push(prev + " " + v);
      prev = 0;
    }
  }
}
process.stdout.write(out.join("\n") + "\n");
