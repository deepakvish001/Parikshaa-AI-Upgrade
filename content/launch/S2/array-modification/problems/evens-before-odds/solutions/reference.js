const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array: every even value in its old order, then every odd value in its old order.
// x % 2 !== 0 means odd, also for negative x (in JavaScript -3 % 2 is -1, not 1).
function evensFirst(a) {
  const n = a.length;
  const b = new Array(n).fill(0);
  let j = 0;
  for (const x of a) {
    if (x % 2 === 0) {
      b[j] = x;
      j++;
    }
  }
  for (const x of a) {
    if (x % 2 !== 0) {
      b[j] = x;
      j++;
    }
  }
  return b;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const b = evensFirst(a);
process.stdout.write(b.join(" ") + "\n");
