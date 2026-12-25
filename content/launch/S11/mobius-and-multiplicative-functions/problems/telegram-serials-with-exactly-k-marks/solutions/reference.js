const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countMarked(n, K) {
  const r = Math.floor(Math.sqrt(n));
  const omega = new Uint8Array(r + 1);
  const used = new Uint8Array(r + 1);
  for (let p = 2; p <= r; p++) {
    if (omega[p]) continue;
    for (let m = p; m <= r; m += p) omega[m]++;
    for (let m = p * p; m <= r; m += p * p) used[m] = 1;
  }
  const sums = new Array(21).fill(0);
  for (let m = 1; m <= r; m++) if (!used[m]) sums[omega[m]] += Math.floor(n / (m * m));
  let total = 0;
  for (let w = K; w <= 20; w++) {
    let c = 1;
    for (let i = 1; i <= K; i++) c = (c * (w - K + i)) / i;
    total += ((w - K) % 2 ? -c : c) * sums[w];
  }
  return total;
}

console.log(String(countMarked(data[0], data[1])));
