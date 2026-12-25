const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function phiOf(n) {
  let result = n;
  for (let p = 2; p * p <= n; p++) {
    if (n % p !== 0) continue;
    result -= result / p;
    while (n % p === 0) n /= p;
  }
  if (n > 1) result -= result / n;
  return result;
}
function mulMod(x, y, mod) {
  const whole = x * y;
  if (whole <= Number.MAX_SAFE_INTEGER) return whole % mod;
  return (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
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

function almanacValue(m, tokens) {
  const mods = [m];
  while (mods[mods.length - 1] > 1) mods.push(phiOf(mods[mods.length - 1]));
  const levels = mods.length;
  const caps = [];
  const rows = [];
  for (const token of tokens) {
    let cap;
    let row;
    if (token === "+" || token === "*" || token === "^") {
      const cy = caps.pop();
      const ry = rows.pop();
      const cx = caps.pop();
      const rx = rows.pop();
      if (token === "+") {
        cap = cx + cy;
        row = rx.map((u, i) => (u + ry[i]) % mods[i]);
      } else if (token === "*") {
        cap = cx * cy;
        row = rx.map((u, i) => mulMod(u, ry[i], mods[i]));
      } else {
        cap = 1;
        for (let j = 0; j < cy && cx > 1 && cap < 64; j++) cap *= cx;
        row = rx.map((u, i) => {
          if (mods[i] === 1) return 0;
          return powMod(u, cy < 64 ? cy : ry[i + 1] + mods[i + 1], mods[i]);
        });
      }
    } else {
      const number = Number(token);
      cap = number;
      row = new Array(levels);
      for (let i = 0; i < levels; i++) row[i] = number % mods[i];
    }
    caps.push(Math.min(cap, 64));
    rows.push(row);
  }
  return rows[0][0];
}

console.log(almanacValue(Number(data[0]), data.slice(2)));
