const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Bug: uses plain Numbers. n, c and the copies pass 2^53 (about 9 * 10^15) and get rounded,
// so the fraction printed for big days is wrong.
function gcdOf(x, y) {
  while (y !== 0) {
    const r = x % y;
    x = y;
    y = r;
  }
  return x;
}

function fairFee(n, c, f) {
  let num = 1, den = 1, cap = c, copies = 0;
  while (cap <= n - 1) {
    copies += cap;
    const i = cap + 1;
    num = i + copies;
    den = i;
    if (cap > Math.floor((n - 1) / f)) break;
    cap *= f;
  }
  const g = gcdOf(num, den);
  return [num / g, den / g];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const r = fairFee(Number(data[1 + 3 * q]), Number(data[2 + 3 * q]), Number(data[3 + 3 * q]));
  out.push(r[0].toLocaleString("fullwide", { useGrouping: false }) + "/" + r[1].toLocaleString("fullwide", { useGrouping: false }));
}
process.stdout.write(out.join("\n") + "\n");
