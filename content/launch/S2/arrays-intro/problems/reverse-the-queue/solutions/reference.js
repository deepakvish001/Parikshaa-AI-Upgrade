const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array of the same size. Box j gets the j-th person counted from the back.
function reverseQueue(a) {
  const n = a.length;
  const r = new Array(n).fill(0);
  let j = 0;
  for (let i = n - 1; i >= 0; i--) {
    r[j] = a[i];
    j++;
  }
  return r;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = reverseQueue(a);
process.stdout.write(r.join(" ") + "\n");
