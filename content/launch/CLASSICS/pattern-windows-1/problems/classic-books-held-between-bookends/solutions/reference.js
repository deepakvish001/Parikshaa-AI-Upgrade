const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// checks[i] = [l, r], places from 1. Return one answer per check.
function countHeld(s, checks) {
  const n = s.length;
  const books = new Int32Array(n + 1);
  const left = new Int32Array(n);
  const right = new Int32Array(n);
  let last = -1;
  for (let i = 0; i < n; i++) {
    if (s[i] === "|") last = i;
    left[i] = last;
    books[i + 1] = books[i] + (s[i] === "b" ? 1 : 0);
  }
  let nearest = n;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === "|") nearest = i;
    right[i] = nearest;
  }
  return checks.map(([l, r]) => {
    const first = right[l - 1];
    const end = left[r - 1];
    return first < end ? books[end] - books[first] : 0;
  });
}

const q = Number(data[1]);
const checks = [];
for (let j = 0; j < q; j++) checks.push([Number(data[3 + 2 * j]), Number(data[4 + 2 * j])]);
console.log(countHeld(data[2], checks).join("\n"));
