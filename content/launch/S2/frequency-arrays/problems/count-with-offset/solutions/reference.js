const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const OFFSET = 1000; // value x lives in box x + OFFSET: -1000 -> box 0, 1000 -> box 2000

function countWithOffset(a) {
  const cnt = new Array(2 * OFFSET + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    cnt[x + OFFSET]++;
  }
  return cnt;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const cnt = countWithOffset(a);
const out = [];
for (let b = 0; b < cnt.length; b++) {
  if (cnt[b] > 0) out.push(b - OFFSET + " " + cnt[b]);
}
process.stdout.write(out.join("\n") + "\n");
