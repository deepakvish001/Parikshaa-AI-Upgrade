const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Leap of faith: out gets the k-th list (in dictionary order) among the non-empty
// increasing lists made of the numbers lo..n.
// k and the block sizes reach 2^60, past 2^53: they are BigInt.
function kthList(lo, n, k, out) {
  let j = lo;
  let block = 1n << BigInt(n - j);
  while (k > block) {
    k -= block;
    j++;
    block = 1n << BigInt(n - j);
  }
  out.push(j);
  // Inside the block of j, the first list is [j] alone.
  if (k === 1n) return;
  kthList(j + 1, n, k - 1n, out);
}

const t = Number(data[0]);
const lines = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[1 + 2 * q]);
  const k = BigInt(data[2 + 2 * q]);
  const out = [];
  kthList(1, n, k, out);
  lines.push(out.join(" "));
}
process.stdout.write(lines.join("\n") + "\n");
