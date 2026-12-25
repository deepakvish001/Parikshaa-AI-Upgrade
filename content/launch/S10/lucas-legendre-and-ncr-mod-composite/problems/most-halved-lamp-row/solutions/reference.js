const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and p are BigInt. Return [depth, k].
function deepestSplit(n, p) {
  let top = 1n, places = 0;
  while (top <= n / p) {
    top *= p;
    places++;
  }
  let stuck = 0;
  for (let rest = n; stuck < places && rest % p === p - 1n; rest /= p) stuck++;
  const depth = places - stuck;
  return [depth, depth ? (n % top) + 1n : 0n];
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(deepestSplit(BigInt(data[1 + 2 * i]), BigInt(data[2 + 2 * i])).join(" "));
console.log(out.join("\n"));
