const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 67108859;
function zArray(s) {
  const n = s.length;
  const z = new Int32Array(n);
  z[0] = n;
  let left = 0, right = 0;
  for (let i = 1; i < n; i++) {
    let k = 0;
    if (i < right) k = Math.min(right - i, z[i - left]);
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  return z;
}
// Return [smallest possible routine, number of possible routines].
function routines(s) {
  const n = s.length;
  const z = zArray(s), back = zArray(s.split("").reverse().join(""));
  const base = 1000 + Math.floor(Math.random() * (MOD - 2000));
  const h = new Array(n + 1).fill(0), power = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) {
    h[i + 1] = (h[i] * base + s.charCodeAt(i)) % MOD;
    power[i + 1] = (power[i] * base) % MOD;
  }
  const part = (a, size) => (((h[a + size] - h[a] * power[size]) % MOD) + MOD) % MOD;
  let smallest = 0, total = 0;
  for (let p = 1; p < n; p++) {
    const first = z[p];
    const last = n - p - 1 - back[p];
    let good = false;
    if (first === n - p) good = true;
    else if (first === last) good = first < p || first + 2 * p >= n;
    else if (last - first === p && s[first] === s[last + p]) good = part(first + 1, p - 1) === part(first + p + 1, p - 1);
    if (good) total++;
    if (good && smallest === 0) smallest = p;
  }
  return [smallest, total];
}

console.log(routines(data[0]).join(" "));
