const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
const a = new Int32Array(n);   // a[i] = 1 when chair i + 1 has a cousin
let g = 0;
for (let i = 0; i < n; i++) {
  a[i] = s.charCodeAt(i) - 48;
  g += a[i];
}
// inside = cousins in the window of g chairs that starts at chair start + 1
let inside = 0;
for (let i = 0; i < g; i++) inside += a[i];
let best = inside;
for (let start = 1; start < n; start++) {
  inside += a[(start + g - 1) % n] - a[start - 1];
  if (inside > best) best = inside;
}
process.stdout.write(String(g - best) + "\n");
