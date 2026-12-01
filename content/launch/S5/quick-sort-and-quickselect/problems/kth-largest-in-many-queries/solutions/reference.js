const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the item that would sit at index idx (0-based) if b were sorted.
// Random pivot, three-way split; keep only the part that holds idx. No recursion.
function quickselect(b, idx) {
  let lo = 0, hi = b.length - 1;
  while (true) {
    const v = b[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (b[i] < v) {
        const x = b[lt]; b[lt] = b[i]; b[i] = x;
        lt++; i++;
      } else if (b[i] > v) {
        const x = b[gt]; b[gt] = b[i]; b[i] = x;
        gt--;
      } else {
        i++;
      }
    }
    if (idx < lt) hi = lt - 1;
    else if (idx <= gt) return v;
    else lo = gt + 1;
  }
}

// The k-th largest of a[l..r] (1-based, inclusive) is the (len - k)-th item in sorted order.
function kthLargest(a, l, r, k) {
  const b = a.slice(l - 1, r);
  return quickselect(b, b.length - k);
}

const n = Number(data[0]), q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
let pos = 2 + n;
const out = [];
for (let t = 0; t < q; t++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]), k = Number(data[pos + 2]);
  pos += 3;
  out.push(String(kthLargest(a, l, r, k)));
}
process.stdout.write(out.join("\n") + "\n");
