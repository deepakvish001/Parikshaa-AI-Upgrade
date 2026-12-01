const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_DEPTH = 1000000;
// cnt[v]: how many wells of depth v we have already walked past in this test.
const cnt = new Int32Array(MAX_DEPTH + 1);

// The answer is at most about 2 * 10^10, exact in a JavaScript number.
function countPairs(depths, d) {
  let ans = 0;
  for (const x of depths) {
    const need = d - x;
    if (need >= 0 && need <= MAX_DEPTH) ans += cnt[need];
    cnt[x] += 1;
  }
  for (const x of depths) cnt[x] = 0; // reset only the touched boxes
  return ans;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]), d = Number(data[pos + 1]);
  pos += 2;
  const depths = [];
  for (let k = 0; k < n; k++) depths.push(Number(data[pos + k]));
  pos += n;
  out.push(String(countPairs(depths, d)));
}
process.stdout.write(out.join("\n") + "\n");
