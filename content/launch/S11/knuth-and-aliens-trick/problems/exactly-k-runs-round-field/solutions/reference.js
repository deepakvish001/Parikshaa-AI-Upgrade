const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 65536;
function solveFee(a, fee) {
  const NEG = -1e18;
  const cost = fee * M + 1;
  let fr = 0, run = NEG;
  for (let i = 1; i < a.length; i++) {
    const nf = fr > run ? fr : run;
    run = (run > fr - cost ? run : fr - cost) + a[i] * M;
    fr = nf;
  }
  let best = Math.max(fr, run);
  fr = NEG;
  run = a[0] * M - cost;
  for (let i = 1; i < a.length; i++) {
    const nf = fr > run ? fr : run;
    run = (run > fr - cost ? run : fr - cost) + a[i] * M;
    fr = nf;
  }
  best = Math.max(best, fr);
  let first = a[0] * M;
  fr = NEG;
  run = NEG;
  for (let i = 1; i < a.length; i++) {
    const nf = Math.max(fr, run, first);
    run = (run > fr - cost ? run : fr - cost) + a[i] * M;
    fr = nf;
    first += a[i] * M;
  }
  return Math.max(best, run);
}
// Return the best profit with exactly k runs on the ring a[0..n-1].
function bestRuns(n, k, a) {
  let total = 0;
  for (const x of a) total += Math.abs(x);
  let low = -total - 1, high = total + 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const score = solveFee(a, mid);
    const value = Math.ceil(score / M);
    if (value * M - score <= k) high = mid;
    else low = mid + 1;
  }
  return Math.ceil(solveFee(a, low) / M) + low * k;
}

console.log(String(bestRuns(data[0], data[1], data.slice(2))));
