const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// size holds the team sizes, u is the number of umpires. Return the number of handshakes.
function handshakes(size, u) {
  let total = 0;
  let seen = 0;
  const all = size.reduce((a, b) => a + b, 0);
  for (const s of size) {
    total += s * (all - s);
    seen += s;
  }
  return total + u * seen;
}

console.log(String(handshakes(data.slice(2), data[1])));
