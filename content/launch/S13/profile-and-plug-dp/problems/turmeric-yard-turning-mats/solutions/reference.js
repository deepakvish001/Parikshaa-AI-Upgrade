const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

// a * b modulo P without BigInt, for 0 <= a, b < P
function mul(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

// price[i][j] is for the point after row i and column j (both from 0).
function turningCost(r, c, price) {
  const full = 1 << c;
  // lines[k][mask] = ways to fill k rows so that exactly the cells of mask stick out below
  let cur = new Float64Array(full);
  cur[0] = 1;
  const lines = [cur];
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const nxt = new Float64Array(full);
      for (let mask = 0; mask < full; mask++) {
        const ways = cur[mask];
        if (ways === 0) continue;
        if ((mask >> j) & 1) {
          nxt[mask ^ (1 << j)] += ways;
        } else {
          nxt[mask | (1 << j)] += ways;
          if (j + 1 < c && !((mask >> (j + 1)) & 1)) nxt[mask | (2 << j)] += ways;
        }
      }
      for (let mask = 0; mask < full; mask++) nxt[mask] %= P;
      cur = nxt;
    }
    lines.push(cur);
  }
  let answer = 0;
  for (let k = 1; k < r; k++) {
    // table[j][x + 8] = layouts whose signed count at this point is x
    const table = Array.from({ length: c }, () => new Float64Array(17));
    for (let mask = 0; mask < full; mask++) {
      if (lines[k][mask] === 0 || lines[r - k][mask] === 0) continue;
      const ways = mul(lines[k][mask], lines[r - k][mask]);
      let level = 8;
      for (let j = 0; j + 1 < c; j++) {
        if ((mask >> j) & 1) level += j & 1 ? -1 : 1;
        table[j][level] = (table[j][level] + ways) % P;
      }
    }
    for (let j = 0; j + 1 < c; j++) {
      let pairs = 0;
      for (let a = 0; a < 17; a++) {
        for (let b = a + 1; b < 17; b++) {
          pairs = (pairs + mul(table[j][a], table[j][b]) * (b - a)) % P;
        }
      }
      answer = (answer + mul((2 * pairs) % P, price[k - 1][j] % P)) % P;
    }
  }
  return answer;
}

const [r, c] = data;
const price = [];
for (let i = 0; i < r - 1; i++) price.push(data.slice(2 + i * (c - 1), 2 + (i + 1) * (c - 1)));
console.log(turningCost(r, c, price));
