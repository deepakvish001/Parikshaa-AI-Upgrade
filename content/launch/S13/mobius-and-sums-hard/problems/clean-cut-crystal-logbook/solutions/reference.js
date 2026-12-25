const MOD = 1000000007;

// a * b modulo MOD for 0 <= a, b < MOD, without BigInt
function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function root(x) {
  let r = Math.floor(Math.sqrt(x));
  while (r * r > x) r--;
  while ((r + 1) * (r + 1) <= x) r++;
  return r;
}

// Return the number of possible logs for a crystal of n grams, modulo MOD.
function countLogs(n) {
  const top = root(n);
  const mu = new Int32Array(top + 1).fill(1);
  const composite = new Uint8Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (composite[p]) continue;
    for (let j = p; j <= top; j += p) {
      composite[j] = 1;
      mu[j] = -mu[j];
    }
    for (let j = p * p; j <= top; j += p * p) mu[j] = 0;
  }
  const size = Math.min(n, Math.floor(Math.pow(n, 0.62)) + 1);
  const free = new Uint8Array(size + 1).fill(1);
  free[0] = 0;
  for (let d = 2; d * d <= size; d++) {
    for (let j = d * d; j <= size; j += d * d) free[j] = 0;
  }
  const settings = [];
  for (let i = 2; i <= size; i++) if (free[i]) settings.push(i);
  const exact = new Float64Array(size + 1);
  exact[1] = 1;
  for (let v = 1; v <= size / 2; v++) {
    exact[v] %= MOD;
    for (let z = 0; z < settings.length && settings[z] * v <= size; z++) {
      exact[v * settings[z]] += exact[v];
    }
  }
  const logs = new Float64Array(size + 1), clean = new Float64Array(size + 1);
  for (let v = 1; v <= size; v++) {
    exact[v] %= MOD;
    logs[v] = (logs[v - 1] + exact[v]) % MOD;
    clean[v] = clean[v - 1] + free[v];
  }
  const far = Math.floor(n / size);
  const bigClean = new Float64Array(far + 1), bigLogs = new Float64Array(far + 1);
  for (let j = 1; j <= far; j++) {
    const x = Math.floor(n / j);
    for (let d = 1; d * d <= x; d++) bigClean[j] += mu[d] * Math.floor(x / (d * d));
  }
  for (let j = far; j >= 1; j--) {
    const x = Math.floor(n / j), s = root(x);
    let found = 1 + MOD - mul(logs[s], clean[s]);
    for (let z = 0; z < settings.length && settings[z] <= s; z++) {
      const i = settings[z];
      found += j * i <= far ? bigLogs[j * i] : logs[Math.floor(x / i)];
    }
    for (let v = 1; v <= s; v++) {
      found += mul(exact[v], j * v <= far ? bigClean[j * v] : clean[Math.floor(x / v)]);
    }
    bigLogs[j] = found % MOD;
  }
  return bigLogs[1];
}

console.log(countLogs(Number(require("fs").readFileSync(0, "utf8"))));
