const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [E, remainder of M modulo p ** e].
function productRow(n, p, e) {
  const q = p ** e;
  const phi = q - q / p;
  let total = 0;
  for (let power = p; power <= n; power *= p) total += Math.floor(n / power) * (power - 1 - (n % power));
  let result = 1;
  let step = 2 % phi;
  const shift = (phi - ((n + 1) % phi)) % phi;
  for (let limit = n; limit > 0; limit = Math.floor(limit / p)) {
    for (let r = 1; r < q && r <= limit; r++) {
      if (r % p === 0) continue;
      const terms = Math.floor((limit - r) / q) + 1;
      const c = terms % (2 * phi);
      const numbers = c * r + q * ((c * (c - 1)) / 2);
      let times = (step * (numbers % phi) + shift * c) % phi;
      for (let base = r; times > 0; times = Math.floor(times / 2), base = (base * base) % q) {
        if (times % 2 === 1) result = (result * base) % q;
      }
    }
    step = (step * p) % phi;
  }
  return [total, result % q];
}

for (let i = 0; i < data[0]; i++) console.log(productRow(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]).join(" "));
