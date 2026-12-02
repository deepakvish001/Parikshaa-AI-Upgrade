const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const LIMIT = 1000000;
const omega = new Uint8Array(LIMIT + 1);   // distinct primes of x
for (let p = 2; p <= LIMIT; p++) {
  if (omega[p] === 0) for (let m = p; m <= LIMIT; m += p) omega[m]++;
}
const pre = [null];   // pre[k][x] = how many of 1..x have exactly k distinct primes
for (let k = 1; k <= 7; k++) {
  const arr = new Int32Array(LIMIT + 1);
  for (let x = 1; x <= LIMIT; x++) arr[x] = arr[x - 1] + (omega[x] === k ? 1 : 0);
  pre.push(arr);
}
const q = data[0];
const out = [];
for (let j = 0; j < q; j++) {
  const n = data[1 + 2 * j], k = data[2 + 2 * j];
  out.push(pre[k][n]);
}
process.stdout.write(out.join("\n") + "\n");
