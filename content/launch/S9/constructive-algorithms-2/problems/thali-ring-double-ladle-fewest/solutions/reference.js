const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, b are 0-based arrays. Return the array x, or null.
function ladlePlan(n, a, b) {
  const c = new Array(n);
  let last = 0;
  for (let i = 0; i < n; i++) {
    last = b[i] - a[i] - last;
    c[i] = last;
  }
  let t;
  if (n % 2 === 1) {
    if (c[n - 1] % 2 !== 0) return null;
    t = c[n - 1] / 2;
  } else {
    if (c[n - 1] !== 0) return null;
    const marks = c.map((v, i) => (i % 2 === 0 ? v : -v)).sort((p, q) => p - q);
    t = marks[n / 2];
  }
  return c.map((v, i) => (i % 2 === 0 ? v - t : v + t));
}

const n = data[0];
const x = ladlePlan(n, data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n));
if (x === null) console.log("NO");
else {
  console.log("YES");
  console.log(x.join(" "));
}
