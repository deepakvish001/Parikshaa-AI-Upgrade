const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353n;

// a is the oil of the fires around the ring (numbers). Return the expected sum modulo MOD as a BigInt.
function expectedReport(a) {
  const n = a.length;
  const N = BigInt(n);
  const inv = [0n, 1n];
  for (let i = 2; i <= n; i++) inv.push(((MOD - MOD / BigInt(i)) * inv[Number(MOD % BigInt(i))]) % MOD);
  const harmonic = [0n];
  for (let i = 1; i <= n; i++) harmonic.push((harmonic[i - 1] + inv[i]) % MOD);
  // fires strictly between the two, on the side with distance d
  const inside = (d) => BigInt(d - 1) * (inv[d + 1] - 2n * inv[n]) + 2n * (harmonic[n] - harmonic[n - d + 1]);
  const alone = 1n + 2n * (harmonic[n] - 1n) - (N - 1n) * inv[n];
  let squares = 0;
  for (const x of a) squares += x * x;
  let answer = (alone * BigInt(squares)) % MOD;
  for (let d = 1; d < n; d++) {
    const together = 2n * (inv[d + 1] + inv[n - d + 1] - inv[n]) + inside(d) + inside(n - d);
    let products = 0;
    for (let j = 0; j + d < n; j++) products += a[j] * a[j + d];
    answer = (answer + 2n * together * BigInt(products)) % MOD;
  }
  return ((answer % MOD) + MOD) % MOD;
}

console.log(expectedReport(data.slice(1)).toString());
