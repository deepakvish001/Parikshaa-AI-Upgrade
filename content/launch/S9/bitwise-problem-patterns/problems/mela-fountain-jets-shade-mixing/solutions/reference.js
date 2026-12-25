const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a[i] is the starting shade of jet i + 1, t is a BigInt. Return the shades after t seconds.
function finalShades(n, s, t, a) {
  const shades = a.slice();
  for (let reach = s; t > 0n && reach < n; t >>= 1n, reach *= 2) {
    if (t & 1n) {
      for (let i = n - 1; i >= reach; i--) shades[i] ^= shades[i - reach];
    }
  }
  return shades;
}

const n = Number(data[0]);
const s = Number(data[1]);
console.log(finalShades(n, s, BigInt(data[2]), data.slice(3).map(Number)).join(" "));
