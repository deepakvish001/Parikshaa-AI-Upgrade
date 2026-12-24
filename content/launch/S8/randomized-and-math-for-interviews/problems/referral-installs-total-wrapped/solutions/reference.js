const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// All four are BigInt. Return (a + a*r + ... + a*r^(n-1)) % m.
function counterShows(a, r, n, m) {
  let total = 0n;
  let power = 1n % m;
  for (const bit of n.toString(2)) {
    total = (total * (1n + power)) % m;
    power = (power * power) % m;
    if (bit === "1") {
      total = (total * r + 1n) % m;
      power = (power * r) % m;
    }
  }
  return ((a % m) * total) % m;
}

const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const [a, r, n, m] = data.slice(1 + 4 * c, 5 + 4 * c).map(BigInt);
  out.push(counterShows(a, r, n, m).toString());
}
console.log(out.join("\n"));
