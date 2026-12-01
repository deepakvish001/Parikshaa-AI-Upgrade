const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Bug: keeps the work in a plain Number. Numbers are exact only up to 2^53 (about 9 * 10^15),
// and work(n) passes that for n above about 3 * 10^14, so the last digits get rounded.
const memo = new Map();
memo.set(0, 0);

function work(n) {
  const known = memo.get(n);
  if (known !== undefined) return known;
  const res = n + work(Math.floor(n / 2)) + work(Math.floor(n / 3)) + work(Math.floor(n / 6));
  memo.set(n, res);
  return res;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(String(work(Number(data[1 + q]))));
process.stdout.write(out.join("\n") + "\n");
