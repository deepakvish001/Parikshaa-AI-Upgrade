const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mulMod(x, y, mod) {
  let r = 0;
  for (let shift = 68719476736; shift >= 1; shift /= 4096) {
    const chunk = Math.floor(y / shift) % 4096;
    r = (((r * 4096) % mod) + x * chunk) % mod;
  }
  return r;
}
function powMod(b, e, mod) {
  let r = 1 % mod;
  b %= mod;
  while (e > 0) {
    if (e % 2 === 1) r = mulMod(r, b, mod);
    b = mulMod(b, b, mod);
    e = Math.floor(e / 2);
  }
  return r;
}
function primePowers(n) {
  const found = [];
  for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) {
    if (n % p !== 0) continue;
    let e = 0;
    while (n % p === 0) {
      n /= p;
      e++;
    }
    found.push([p, e]);
  }
  if (n > 1) found.push([n, 1]);
  return found;
}
function gcdOf(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

function countRounds(m, a) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
