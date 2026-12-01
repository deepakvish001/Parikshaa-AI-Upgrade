const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the first index j >= i with a[j] === x, or -1 if there is none. Use recursion, no loop.
// Base cases: i === a.length (not found), a[i] === x (found). Otherwise ask firstIndex(a, i + 1, x).
function firstIndex(a, i, x) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const q = Number(data[1 + n]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  out.push(String(firstIndex(a, 0, x)));
}
process.stdout.write(out.join("\n") + "\n");
