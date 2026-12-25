const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function emptySeats(n, a, b) {
  const m = n - 1;
  let total = 0n;
  let k = a;
  while (k <= b) {
    const q = Math.floor(m / k);
    const end = q === 0 ? b : Math.min(b, Math.floor(m / q));
    const first = (q + 1) * k - n;
    const last = (q + 1) * end - n;
    total += (BigInt(first + last) * BigInt(end - k + 1)) / 2n;
    k = end + 1;
  }
  return total;
}

console.log(emptySeats(data[0], data[1], data[2]).toString());
