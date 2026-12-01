// Every value is at most 10^7, so a plain number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
// 1 array for all tests, sized for the largest n; values above n are never stored.
const seen = new Uint8Array(200001);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  let ok = true;
  for (let i = 0; i < n; i++) {
    const v = Number(data[pos + i]);
    if (v > n || seen[v]) {
      ok = false;
      break;
    }
    seen[v] = 1;
  }
  pos += n;
  for (let v = 1; v <= n; v++) seen[v] = 0;
  out.push(ok ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
