const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Locker numbers and k go up to 10^18, past 2^53, so they are BigInt.
let pos = 0;
const n = Number(tok[pos++]), q = Number(tok[pos++]);
const t = [];
for (let i = 0; i < n; i++) t.push(BigInt(tok[pos++]));
t.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
const d = [];   // the taken lockers, sorted, each once
for (const x of t) if (d.length === 0 || d[d.length - 1] !== x) d.push(x);
const m = d.length;
// free[i] = d[i] - 1 - i, the free numbers below d[i]; it never decreases.
const free = d.map((x, i) => x - 1n - BigInt(i));
const out = [];
for (let j = 0; j < q; j++) {
  const k = BigInt(tok[pos++]);
  let lo = 0, hi = m - 1, p = m;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (free[mid] >= k) {
      p = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push((k + BigInt(p)).toString());
}
process.stdout.write(out.join("\n") + "\n");
