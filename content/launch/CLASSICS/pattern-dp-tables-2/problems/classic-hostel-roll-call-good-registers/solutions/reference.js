const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// days[i] is a number of nights. Return the count of clean records for each, modulo 998244353.
function countRecords(days) {
  const mod = 998244353;
  let top = 0;
  for (const n of days) top = Math.max(top, n);
  const total = new Array(top + 1);
  let [a, b, c, d, e, f] = [1, 0, 0, 0, 0, 0];
  for (let night = 0; night <= top; night++) {
    total[night] = (a + b + c + d + e + f) % mod;
    const clean = a + b + c;
    const missed = d + e + f;
    [a, b, c, d, e, f] = [clean % mod, a, b, (clean + missed) % mod, d, e];
  }
  return days.map((n) => total[n]);
}

console.log(countRecords(data.slice(1)).join(" "));
