const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const mulmod = (a, b, P) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// Return the number of pairs of entries that can be mixed up.
function closePairs(m, tickets) {
  const mods = [2147483647, 2147483629];
  const bases = mods.map((P) => 500 + Math.floor(Math.random() * (P - 1000)));
  const pws = mods.map((P, t) => {
    const pw = [1];
    for (let i = 0; i < m; i++) pw.push(mulmod(pw[i], bases[t], P));
    return pw;
  });
  const times = new Map();
  for (const w of tickets) times.set(w, (times.get(w) || 0) + 1);
  const codes = [];
  const byHash = new Map();
  for (const [word, c] of times) {
    const h = mods.map((P, t) => {
      let v = 0;
      for (let i = 0; i < m; i++) v = (mulmod(v, bases[t], P) + word.charCodeAt(i)) % P;
      return v;
    });
    codes.push([word, c, h]);
    byHash.set(h[0] + "," + h[1], c);
  }
  const holes = new Map();
  let total = 0;
  for (const [word, c, h] of codes) {
    for (let i = 0; i < m; i++) {
      const code = word.charCodeAt(i);
      const key =
        ((h[0] + mods[0] - mulmod(code, pws[0][m - 1 - i], mods[0])) % mods[0]) +
        "," +
        ((h[1] + mods[1] - mulmod(code, pws[1][m - 1 - i], mods[1])) % mods[1]);
      const old = holes.get(key) || 0;
      total += c * old;
      holes.set(key, old + c);
    }
    for (let i = 0; i + 1 < m; i++) {
      const d = word.charCodeAt(i + 1) - word.charCodeAt(i);
      if (d > 0) {
        const other = mods.map((P, t) => (h[t] + mulmod(d, (pws[t][m - 1 - i] + P - pws[t][m - 2 - i]) % P, P)) % P);
        total += c * (byHash.get(other[0] + "," + other[1]) || 0);
      }
    }
  }
  return total;
}

console.log(String(closePairs(Number(data[1]), data.slice(2))));
