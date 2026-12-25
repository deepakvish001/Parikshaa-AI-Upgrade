const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the brightness of bulb i. Return the smallest code x, or -1.
function hillCode(n, a) {
  const bit = new Int32Array(n), afterOne = new Int32Array(n), afterZero = new Int32Array(n);
  for (let i = 0; i + 1 < n; i++) {
    const differ = a[i] ^ a[i + 1];
    if (differ === 0) return -1;
    bit[i] = 1 << (31 - Math.clz32(differ));
  }
  for (let i = n - 2; i >= 0; i--) {
    const set = (a[i] & bit[i]) !== 0;
    afterOne[i] = afterOne[i + 1] | (set ? 0 : bit[i]);
    afterZero[i] = afterZero[i + 1] | (set ? bit[i] : 0);
  }
  let best = -1, one = 0, zero = 0;
  for (let peak = 0; peak < n; peak++) {
    const ones = one | afterOne[peak];
    if ((ones & (zero | afterZero[peak])) === 0 && (best < 0 || ones < best)) best = ones;
    if (peak < n - 1) {
      if (a[peak] & bit[peak]) one |= bit[peak];
      else zero |= bit[peak];
    }
  }
  return best;
}

const n = data[0];
console.log(hillCode(n, data.slice(1)));
