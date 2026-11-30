// The contest template in JavaScript: read all of stdin, walk the tokens with 1 pointer, loop over
// the t garlands, and join the answers once. Flower j of kind x adds k * j - s, where k earlier
// flowers of kind x stand at positions adding up to s. The answer stays below 1.4 * 10^15 < 2^53,
// so a Number is exact. cnt and pos are made once; after a garland we clear only the kinds it used.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const MAXC = 1000000;
const cnt = new Float64Array(MAXC + 1);
const pos = new Float64Array(MAXC + 1);
const out = [];
let t = Number(data[p++]);
while (t-- > 0) {
  const n = Number(data[p++]);
  const c = new Int32Array(n + 1);
  let ans = 0;
  for (let j = 1; j <= n; j++) {
    const x = (c[j] = Number(data[p++]));
    ans += cnt[x] * j - pos[x];
    cnt[x] += 1;
    pos[x] += j;
  }
  for (let j = 1; j <= n; j++) cnt[c[j]] = pos[c[j]] = 0;
  out.push(String(ans));
}
process.stdout.write(out.join("\n") + "\n");
