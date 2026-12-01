const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), k = Number(tok[1]);
const s = tok[2];
// stop[j] = 1 when a press that started at j - k stops covering lamps at lamp j
const stop = new Uint8Array(n + 1);
let cur = 0, presses = 0;
for (let i = 0; i < n; i++) {
  cur ^= stop[i];
  const now = (s.charCodeAt(i) - 48) ^ cur;
  if (now === 0) {
    if (i + k > n) {
      presses = -1;
      break;
    }
    presses++;
    cur ^= 1;
    stop[i + k] ^= 1;
  }
}
process.stdout.write(presses + "\n");
