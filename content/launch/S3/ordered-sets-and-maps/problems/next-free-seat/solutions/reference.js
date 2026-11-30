// JavaScript has no TreeSet. Seats are only taken, never freed, so jump[x] points from a
// taken seat further right; following it from s reaches the smallest free seat >= s.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const jump = new Int32Array(n + 2);
for (let x = 0; x <= n + 1; x++) jump[x] = x;
const out = [];
for (let j = 0; j < q; j++) {
  let s = Number(data[2 + j]);
  let seat = s;
  while (jump[seat] !== seat) seat = jump[seat];
  while (jump[s] !== seat) {
    const next = jump[s];
    jump[s] = seat;
    s = next;
  }
  if (seat > n) out.push("NONE");
  else {
    jump[seat] = seat + 1;
    out.push(String(seat));
  }
}
process.stdout.write(out.join("\n") + "\n");
