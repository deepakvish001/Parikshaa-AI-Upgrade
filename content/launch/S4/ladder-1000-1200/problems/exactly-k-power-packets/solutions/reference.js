const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[1 + 2 * c]);
  const k = Number(data[2 + 2 * c]);
  // cnt[j] = packets of 2^j grams, from the binary form of n (n < 2^31, so >> is safe).
  const cnt = [];
  let have = 0;
  for (let j = 0; j < 31; j++) {
    cnt.push((n >> j) & 1);
    have += cnt[j];
  }
  if (k < have || k > n) {
    out.push("NO");
    continue;
  }
  let need = k - have;
  // Split from the top down, many packets at once.
  for (let j = 30; j >= 1 && need > 0; j--) {
    const x = Math.min(cnt[j], need);
    cnt[j] -= x;
    cnt[j - 1] += 2 * x;
    need -= x;
  }
  const lines = [];
  for (let j = 0; j < 31; j++) if (cnt[j] > 0) lines.push(2 ** j + " " + cnt[j]);
  out.push("YES", String(lines.length), ...lines);
}
process.stdout.write(out.join("\n") + "\n");
