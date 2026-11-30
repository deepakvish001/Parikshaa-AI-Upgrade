const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 100000;
const cnt = new Int32Array(MAXV + 1); // made once, starts full of zeros

function modeOf(a) {
  for (const x of a) cnt[x]++;
  // Walk this day's codes, not all 100001 boxes. Strict > keeps the smaller code on a tie.
  let best = a[0];
  let bestCount = cnt[a[0]];
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    if (cnt[x] > bestCount || (cnt[x] === bestCount && x < best)) {
      best = x;
      bestCount = cnt[x];
    }
  }
  // Clear only the boxes this day used, so the next day starts from zeros.
  for (const x of a) cnt[x] = 0;
  return best;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  out.push(String(modeOf(a)));
}
process.stdout.write(out.join("\n") + "\n");
