const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), L = Number(tok[1]);
const s = tok[2];
// JavaScript bit operators work on 32 bits only, and a key needs up to 40 bits. So the window is
// packed with * 4 and %, which stay exact for numbers below 2^53.
const size = Math.pow(4, L);
const code = { S: 0, R: 1, G: 2, M: 3 };
let key = 0;
const seen = new Set();
const twice = new Set();
for (let i = 0; i < n; i++) {
  key = (key * 4 + code[s[i]]) % size;
  if (i >= L - 1) {
    if (seen.has(key)) twice.add(key);
    else seen.add(key);
  }
}
process.stdout.write(twice.size + "\n");
