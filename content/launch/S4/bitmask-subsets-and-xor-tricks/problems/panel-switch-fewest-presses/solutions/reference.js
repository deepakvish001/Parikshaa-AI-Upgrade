const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
const n = data[p++], m = data[p++], q = data[p++];
const s = data.slice(p, p + n);
p += n;
const N = 1 << n;
const xr = new Int32Array(N), pc = new Int8Array(N);
const best = new Int8Array(1 << m).fill(-1);
best[0] = 0; // pressing nothing gives the all-off pattern
for (let mask = 1; mask < N; mask++) {
  const low = mask & -mask;
  const prev = mask ^ low;
  xr[mask] = xr[prev] ^ s[31 - Math.clz32(low)];
  pc[mask] = pc[prev] + 1;
  const x = xr[mask];
  if (best[x] < 0 || pc[mask] < best[x]) best[x] = pc[mask];
}
const out = [];
for (let k = 0; k < q; k++) out.push(best[data[p++]]);
process.stdout.write(out.join("\n") + "\n");
