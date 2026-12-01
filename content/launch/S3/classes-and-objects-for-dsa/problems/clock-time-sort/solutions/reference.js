const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const secs = new Int32Array(n);
for (let i = 0; i < n; i++) {
  const [h, m, s] = data[1 + i].split(":").map(Number);
  secs[i] = h * 3600 + m * 60 + s;
}
secs.sort(); // a typed array sorts by number, not as text
const two = (x) => (x < 10 ? "0" : "") + x;
const out = [];
for (const sec of secs) out.push(`${two(Math.floor(sec / 3600))}:${two(Math.floor(sec / 60) % 60)}:${two(sec % 60)}`);
process.stdout.write(out.join("\n") + "\n");
