// x reaches 10^18, past 2^53, so x stays a string. Its first digit sum is at most 162, a small
// number, and it has the same remainder mod 9 as x.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = [];
for (let j = 1; j <= q; j++) {
  const x = data[j];
  let steps = 0;
  let y = 0;
  for (const ch of x) y += ch.charCodeAt(0) - 48;
  if (x.length > 1) steps = 1;
  else y = Number(x);
  const last = y === 0 ? 0 : 1 + ((y - 1) % 9);
  while (y >= 10) {
    let s = 0;
    for (let v = y; v > 0; v = Math.floor(v / 10)) s += v % 10;
    y = s;
    steps++;
  }
  out.push(steps + " " + last);
}
process.stdout.write(out.join("\n") + "\n");
