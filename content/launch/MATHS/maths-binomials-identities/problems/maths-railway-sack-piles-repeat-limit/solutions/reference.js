const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// q[i] is [n, r]. Return one answer for each, modulo 1000000007.
function sackPiles(q) {
  const mod = 1000000007;
  let top = 0;
  for (const p of q) top = Math.max(top, p[0]);
  const jumps = [];
  for (let k = 1; (k * (3 * k - 1)) / 2 <= top; k++) {
    const sign = k % 2 === 0 ? 1 : -1;
    jumps.push([(k * (3 * k - 1)) / 2, sign]);
    jumps.push([(k * (3 * k + 1)) / 2, sign]);
  }
  const part = new Array(top + 1).fill(0);
  part[0] = 1;
  for (let i = 1; i <= top; i++) {
    let total = 0;
    for (let j = 0; j < jumps.length && jumps[j][0] <= i; j++) total -= jumps[j][1] * part[i - jumps[j][0]];
    part[i] = ((total % mod) + mod) % mod;
  }
  return q.map(([n, r]) => {
    let total = part[n];
    for (const [g, sign] of jumps) {
      const cut = g * (r + 1);
      if (cut > n) break;
      total += sign * part[n - cut];
    }
    return ((total % mod) + mod) % mod;
  });
}

const q = [];
for (let i = 0; i < data[0]; i++) q.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(sackPiles(q).join("\n"));
