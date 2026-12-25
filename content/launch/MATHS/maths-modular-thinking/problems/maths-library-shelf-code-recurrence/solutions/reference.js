const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the codes of the shelves numbered in wanted (from 1).
function shelfCodes(m, p, q, a, b, wanted) {
  const first = new Int32Array(m * m).fill(-1);
  const codes = [];
  let x = a, y = b;
  while (first[x * m + y] < 0) {
    first[x * m + y] = codes.length;
    codes.push(x);
    [x, y] = [y, (p * y + q * x) % m];
  }
  const start = first[x * m + y], period = codes.length - start;
  return wanted.map((n) => {
    let i = n - 1;
    if (i >= codes.length) i = start + ((i - start) % period);
    return codes[i];
  });
}

const [m, p, q, a, b, t] = data;
console.log(shelfCodes(m, p, q, a, b, data.slice(6, 6 + t)).join(" "));
