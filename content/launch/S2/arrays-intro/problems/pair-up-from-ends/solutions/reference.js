const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Box i pairs with box n - 1 - i. There are n / 2 pairs; if n is odd, box n / 2 is left alone.
function printPairs(a, out) {
  const n = a.length;
  const m = Math.floor(n / 2);
  for (let i = 0; i < m; i++) {
    const j = n - 1 - i;
    out.push(a[i] + " " + a[j]);
  }
  if (n % 2 === 1) {
    out.push(String(a[m]));
  }
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const out = [];
printPairs(a, out);
process.stdout.write(out.join("\n") + "\n");
