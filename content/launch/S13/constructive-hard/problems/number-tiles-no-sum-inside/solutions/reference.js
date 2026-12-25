const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a safe array with at least tiles.length / (k + 1) numbers.
function safeTiles(k, tiles) {
  const P = 2147483647;
  const parts = k * k - 1;
  let r = 1001999;
  while (true) {
    r = (r * 48271) % P;
    const chosen = tiles.filter((tile) => {
      const rest = Number((BigInt(tile) * BigInt(r)) % BigInt(P));
      return P < rest * parts && rest * parts < k * P;
    });
    if (chosen.length * (k + 1) >= tiles.length) return chosen;
  }
}

const chosen = safeTiles(data[1], data.slice(2));
console.log(chosen.length + "\n" + chosen.join(" "));
