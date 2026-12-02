const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  // cnt[b] = how many codes seen so far have bit length b (b = 0 only for the code 0).
  // The answer stays under 2 * 10^10, exact in a JavaScript number.
  const cnt = new Array(32).fill(0);
  let ans = 0;
  for (let i = 0; i < n; i++) {
    const x = Number(data[pos++]);
    const b = x === 0 ? 0 : 32 - Math.clz32(x);
    ans += cnt[b];
    cnt[b]++;
  }
  out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
