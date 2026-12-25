const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function boxes(x, k) {
  let d = 0n;
  while (x >> d > k) d++;
  const extra = x >> d === k ? x & ((1n << d) - 1n) : 0n;
  return (1n << d) + extra;
}

// n, k, p are BigInt. Return [box number, laddoos in it] for laddoo p.
function findBox(n, k, p) {
  let before = 0n;
  while (n > k) {
    const left = n - n / 2n;
    if (p <= left) {
      n = left;
    } else {
      before += boxes(left, k);
      p -= left;
      n -= left;
    }
  }
  return [before + 1n, n];
}

const out = [];
for (let q = 0; q < Number(data[0]); q++) {
  const [n, k, p] = [BigInt(data[1 + 3 * q]), BigInt(data[2 + 3 * q]), BigInt(data[3 + 3 * q])];
  const [box, size] = findBox(n, k, p);
  out.push(box + " " + size);
}
console.log(out.join("\n"));
