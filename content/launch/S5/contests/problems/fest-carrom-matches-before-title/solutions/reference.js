const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and p are BigInt. Return the champion's number of matches.
function matchesPlayed(n, p) {
  let played = 0;
  while (n > 1n) {
    if (p !== n || n % 2n === 0n) played++;
    p = (p + 1n) / 2n;
    n = (n + 1n) / 2n;
  }
  return played;
}

const out = [];
for (let q = 0; q < Number(data[0]); q++) out.push(matchesPlayed(BigInt(data[1 + 2 * q]), BigInt(data[2 + 2 * q])));
console.log(out.join("\n"));
