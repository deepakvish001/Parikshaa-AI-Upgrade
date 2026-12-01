// Codes are at most 2 * 10^5: a Uint8Array is the seen-array.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const seen = new Uint8Array(200001);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++];
  const a = data.slice(pos, pos + n);
  pos += n;
  const lengths = [];
  let start = 0;
  for (let i = 0; i < n; i++) {
    if (seen[a[i]]) {
      for (let j = start; j < i; j++) seen[a[j]] = 0;
      lengths.push(i - start);
      start = i;
    }
    seen[a[i]] = 1;
  }
  for (let j = start; j < n; j++) seen[a[j]] = 0;
  lengths.push(n - start);
  out.push(String(lengths.length));
  out.push(lengths.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
