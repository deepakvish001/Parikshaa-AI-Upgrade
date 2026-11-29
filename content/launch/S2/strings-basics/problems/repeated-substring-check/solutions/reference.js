const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// True if s is its first p characters written again and again.
function repeatsWith(s, p) {
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== s[i % p]) return false;
  }
  return true;
}

// Try every block length p that divides n, from the smallest. p = n always works.
function smallestBlock(s) {
  const n = s.length;
  for (let p = 1; p <= n; p++) {
    if (n % p === 0 && repeatsWith(s, p)) return p;
  }
  return n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(String(smallestBlock(data[1 + k])));
process.stdout.write(out.join("\n") + "\n");
