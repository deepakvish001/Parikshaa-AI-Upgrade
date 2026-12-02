const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = data.slice(pos, pos + n).map(Number);
  pos += n;
  // What stays is a tail a[k..n-1]. Walk from the end; the tail grows until a song repeats.
  const kept = new Set(); // a fresh set for every case
  let cut = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (kept.has(a[i])) {
      cut = i + 1; // a[0..i] must go: i + 1 songs
      break;
    }
    kept.add(a[i]);
  }
  out.push(String(cut));
}
process.stdout.write(out.join("\n") + "\n");
