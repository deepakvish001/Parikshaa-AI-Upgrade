const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]);
const q = Number(data[p++]);
// The number key (x + OFF) * W + (y + OFF) reaches 4 * 10^18, far above 2^53, where JavaScript numbers
// stop being exact. So the key is a string with a separator: "x,y" can never be read 2 ways.
// Normalise each token through Number so "-0" or "007" cannot sneak in a second spelling.
const seen = new Set();
for (let i = 0; i < n; i++) {
  const x = Number(data[p++]), y = Number(data[p++]);
  seen.add(x + "," + y);
}
const out = [];
for (let i = 0; i < q; i++) {
  const x = Number(data[p++]), y = Number(data[p++]);
  out.push(seen.has(x + "," + y) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
