const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// each query is [low, high, c, k], all BigInt. Return one answer per query.
function kthTickets(queries) {
  const answers = [];
  for (let [low, high, c, k] of queries) {
    const blocks = [];
    for (let at = low; at <= high;) {
      let size = at ? (at & -at) : (1n << 60n);
      while (at + size - 1n > high) size >>= 1n;
      blocks.push([(at ^ c) & ~(size - 1n), size]);
      at += size;
    }
    blocks.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
    for (const [start, size] of blocks) {
      if (k <= size) {
        answers.push(start + k - 1n);
        break;
      }
      k -= size;
    }
  }
  return answers;
}

const q = Number(data[0]);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(1 + 4 * i, 5 + 4 * i).map(BigInt));
console.log(kthTickets(queries).join("\n"));
