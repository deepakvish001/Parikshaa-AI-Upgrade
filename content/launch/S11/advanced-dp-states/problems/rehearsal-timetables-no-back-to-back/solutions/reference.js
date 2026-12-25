const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of timetables modulo 998244353.
function countTimetables(n, m, need, size) {
  const MOD = 998244353n;
  if (need.reduce((a, b) => a + b, 0) !== size.reduce((a, b) => a + b, 0)) return 0;
  const choose = [];
  for (let a = 0; a <= 30; a++) {
    choose.push(new Array(31).fill(0));
    choose[a][0] = 1;
    for (let b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
  }
  // exact product of two numbers below the modulus
  const times = (x, y) => ((((x * (y >>> 16)) % 998244353) * 65536) + x * (y & 65535)) % 998244353;
  const count = (v) => need.filter((x) => x === v).length;
  let ways = new Map();
  const pack = (c1, c2, c3, p, q) => (((c1 * 31 + c2) * 31 + c3) * 4 + p) * 4 + q;
  ways.set(pack(count(1), count(2), count(3), 0, 0), 1);
  for (const d of size) {
    const next = new Map();
    for (const [key, value] of ways) {
      const q = key % 4, p = Math.floor(key / 4) % 4;
      const rest = Math.floor(key / 16);
      const c3 = rest % 31, c2 = Math.floor(rest / 31) % 31, c1 = Math.floor(rest / 961);
      for (let a3 = 0; a3 <= Math.min(d, c3); a3++)
        for (let a2 = 0; a2 <= Math.min(d - a3, c2 - q); a2++) {
          const a1 = d - a3 - a2;
          if (a1 > c1 - p) continue;
          const pick = times(times(choose[c3][a3] % 998244353, choose[c2 - q][a2] % 998244353), choose[c1 - p][a1] % 998244353);
          const to = pack(c1 - a1 + a2, c2 - a2 + a3, c3 - a3, a2, a3);
          next.set(to, ((next.get(to) || 0) + times(value, pick)) % 998244353);
        }
    }
    ways = next;
  }
  return ways.get(0) || 0;
}

const [n, m] = data;
console.log(countTimetables(n, m, data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m)));
