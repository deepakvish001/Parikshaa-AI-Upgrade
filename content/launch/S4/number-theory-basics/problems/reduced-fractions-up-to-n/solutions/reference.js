const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const ns = new Array(q);
let N = 1;
for (let i = 0; i < q; i++) {
  ns[i] = Number(data[1 + i]);
  if (ns[i] > N) N = ns[i];
}
// phi sieve: start with phi[b] = b, then each prime p takes 1/p off its multiples.
const phi = new Int32Array(N + 1);
for (let b = 0; b <= N; b++) phi[b] = b;
for (let p = 2; p <= N; p++) {
  if (phi[p] !== p) continue;
  for (let m = p; m <= N; m += p) phi[m] -= phi[m] / p;
}
// The totals stay below 3.1 * 10^11, far inside the exact range of a double (2^53).
const pre = new Float64Array(N + 1);
for (let b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
const out = new Array(q);
for (let i = 0; i < q; i++) out[i] = String(pre[ns[i]]);
process.stdout.write(out.join("\n") + "\n");
