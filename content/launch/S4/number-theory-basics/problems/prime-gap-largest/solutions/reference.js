const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const qs = new Array(q);
let N = 2;
for (let i = 0; i < q; i++) {
  qs[i] = Number(data[1 + i]);
  if (qs[i] > N) N = qs[i];
}
// Sieve of Eratosthenes: isP[x] = 1 when x is prime. Crossing starts at p * p.
const isP = new Uint8Array(N + 1).fill(1);
isP[0] = 0;
isP[1] = 0;
for (let p = 2; p * p <= N; p++) {
  if (isP[p]) for (let m = p * p; m <= N; m += p) isP[m] = 0;
}
// Prefix maximum of the gaps, and the smaller prime of the first pair that reaches it.
const gapAt = new Int32Array(N + 1);
const fromAt = new Int32Array(N + 1);
let last = 0, best = 0, bestFrom = 0;
for (let x = 2; x <= N; x++) {
  if (isP[x]) {
    if (last > 0 && x - last > best) {
      best = x - last;
      bestFrom = last;
    }
    last = x;
  }
  gapAt[x] = best;
  fromAt[x] = bestFrom;
}
const out = [];
for (const n of qs) {
  if (gapAt[n] === 0) out.push("-1");
  else out.push(`${gapAt[n]} ${fromAt[n]} ${fromAt[n] + gapAt[n]}`);
}
process.stdout.write(out.join("\n") + "\n");
