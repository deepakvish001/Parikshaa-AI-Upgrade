const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// m[j][x][y] counts the ways from state x to state y with j different places
function table(t, rows, size) {
  return Array.from({ length: t + 1 }, () => Array.from({ length: rows }, () => new Float64Array(size)));
}

function times(a, b) {
  const t = a.length - 1;
  const rows = a[0].length;
  const size = b[0].length;
  const c = table(t, rows, size);
  for (let i = 0; i <= t; i++) {
    for (let x = 0; x < rows; x++) {
      for (let z = 0; z < size; z++) {
        const p = a[i][x][z];
        if (p === 0) continue;
        const top = p >>> 16;
        const rest = p & 65535;
        for (let j = 0; i + j <= t; j++) {
          const to = c[i + j][x];
          const from = b[j][z];
          for (let y = 0; y < size; y++) {
            const q = from[y];
            if (q !== 0) to[y] = (to[y] + ((q * top) % MOD) * 65536 + q * rest) % MOD;
          }
        }
      }
    }
  }
  return c;
}

// L is a BigInt value.
function riskyTags(B, L, k, c, t) {
  const size = k * k;
  const low = [];
  for (let carry = 0; carry < k; carry++) {
    for (let a = 0; a < B; a++) {
      const value = k * a + carry;
      low.push([carry, Math.floor(value / B), a, value % B]);
    }
  }

  // the high end uses the same list: the carry out is needed, the carry in is guessed
  let step = table(t, size, size);
  for (const [into, out, a, v] of low) {
    for (const [guess, need, b, w] of low) {
      const miss = (v !== b ? 1 : 0) + (w !== a ? 1 : 0);
      if (miss <= t) step[miss][into * k + need][out * k + guess]++;
    }
  }

  let row = table(t, 1, size);
  row[0][0][c * k] = 1;
  for (let pairs = L / 2n; pairs > 0n; pairs >>= 1n) {
    if (pairs & 1n) row = times(row, step);
    if (pairs > 1n) step = times(step, step);
  }

  let answer = 0;
  for (let carry = 0; carry < k; carry++) {
    for (let need = 0; need < k; need++) {
      if (L % 2n === 0n) {
        if (carry !== need) continue;
        for (let j = 0; j <= t; j++) answer += row[j][0][carry * k + need];
        continue;
      }
      for (let a = 0; a < B; a++) {
        const value = k * a + carry;
        if (Math.floor(value / B) !== need) continue;
        const miss = value % B !== a ? 1 : 0;
        for (let j = 0; j + miss <= t; j++) answer += row[j][0][carry * k + need];
      }
    }
  }
  return answer % MOD;
}

const [B, , k, c, t] = data.map(Number);
console.log(riskyTags(B, BigInt(data[1]), k, c, t));
