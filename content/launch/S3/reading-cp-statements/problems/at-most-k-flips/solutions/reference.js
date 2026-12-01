// Two pointers over a window with at most k zeros.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const s = data[pos++];
  let best = 0, zeros = 0, left = 0;
  for (let right = 0; right < n; right++) {
    if (s.charCodeAt(right) === 48) zeros++;
    while (zeros > k) {
      if (s.charCodeAt(left) === 48) zeros--;
      left++;
    }
    if (right - left + 1 > best) best = right - left + 1;
  }
  out.push(String(best));
}
process.stdout.write(out.join("\n") + "\n");
