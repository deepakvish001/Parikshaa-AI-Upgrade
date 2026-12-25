const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Return the money carried, added over all shifts, modulo 1000000007.
function totalCarried(c, a) {
  const n = a.length;
  const value = new Array(2 * n + 4);
  const count = new Array(2 * n + 4);
  let head = n + 1;
  let tail = n + 1;
  let offset = 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    head--;
    value[head] = -offset;
    count[head] = 1;
    offset += a[i];
    let moved = 0;
    let many = 0;
    while (tail > head && value[tail - 1] + offset > c) {
      tail--;
      moved += (value[tail] + offset - c) * count[tail];
      many += count[tail];
    }
    if (many) {
      value[tail] = c - offset;
      count[tail] = many;
      tail++;
    }
    many = 0;
    while (head < tail && value[head] + offset < 0) {
      moved -= (value[head] + offset) * count[head];
      many += count[head];
      head++;
    }
    if (many) {
      head--;
      value[head] = -offset;
      count[head] = many;
    }
    total = (total + mul(moved % MOD, n - i)) % MOD;
  }
  return total;
}

console.log(String(totalCarried(data[1], data.slice(2))));
