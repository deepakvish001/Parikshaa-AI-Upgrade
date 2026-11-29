const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse boxes lo to hi of a in place, with two indexes walking inwards.
function reverseRange(a, lo, hi) {
  while (lo < hi) {
    const tmp = a[lo];
    a[lo] = a[hi];
    a[hi] = tmp;
    lo++;
    hi--;
  }
}

// Turn a by k steps to the left (d = "L") or to the right (d = "R"), in place.
// k is a BigInt: a JavaScript Number cannot hold every integer up to 10^18 exactly.
function rotateHuge(a, k, d) {
  const n = a.length;
  let s = Number(k % BigInt(n));
  if (d === "R") {
    s = (n - s) % n;
  }
  reverseRange(a, 0, s - 1);
  reverseRange(a, s, n - 1);
  reverseRange(a, 0, n - 1);
}

let pos = 0;
let t = Number(data[pos++]);
const out = [];
while (t-- > 0) {
  const n = Number(data[pos++]);
  const k = BigInt(data[pos++]);
  const d = data[pos++];
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos++]));
  rotateHuge(a, k, d);
  out.push(a.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
