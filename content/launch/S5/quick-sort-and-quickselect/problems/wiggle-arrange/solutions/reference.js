const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sort a[lo..hi]: random pivot, three-way split (< v, == v, > v).
// Recurse into the smaller side and loop on the bigger one, so the depth stays about log2 n.
function quickSort3(a, lo, hi) {
  while (lo < hi) {
    const v = a[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (a[i] < v) {
        const x = a[lt]; a[lt] = a[i]; a[i] = x;
        lt++; i++;
      } else if (a[i] > v) {
        const x = a[gt]; a[gt] = a[i]; a[i] = x;
        gt--;
      } else {
        i++;
      }
    }
    if (lt - lo < hi - gt) {
      quickSort3(a, lo, lt - 1);
      lo = gt + 1;
    } else {
      quickSort3(a, gt + 1, hi);
      hi = lt - 1;
    }
  }
}

// Return the shop rule's line for the weights a, or null if it is not a wave.
// When the rule's line is not a wave, no line is (proved in the editorial).
function waveOrder(a) {
  const n = a.length;
  const s = a.slice();
  quickSort3(s, 0, n - 1);
  const m = Math.floor((n + 1) / 2);
  const b = new Array(n);
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) b[i] = s[m - 1 - Math.floor(i / 2)];
    else b[i] = s[n - 1 - Math.floor(i / 2)];
  }
  for (let i = 0; i + 1 < n; i++) {
    const ok = i % 2 === 0 ? b[i] < b[i + 1] : b[i] > b[i + 1];
    if (!ok) return null;
  }
  return b;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  const b = waveOrder(a);
  out.push(b === null ? "-1" : b.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
