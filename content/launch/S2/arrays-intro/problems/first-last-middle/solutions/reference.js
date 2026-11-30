const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The first box is always box 0.
function firstMark(a) {
  return a[0];
}

// An array of size n has boxes 0..n - 1, so the last box is n - 1.
function lastMark(a) {
  const n = a.length;
  return a[n - 1];
}

// (n - 1) / 2, rounded down: the exact middle for odd n, the left one of the two middle boxes for even n.
function middleMark(a) {
  const n = a.length;
  const mid = Math.floor((n - 1) / 2);
  return a[mid];
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  out.push(firstMark(a) + " " + lastMark(a) + " " + middleMark(a));
}
process.stdout.write(out.join("\n") + "\n");
