const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each query is [n, s, p, k]. Return the second of the k-th sniff for each, as BigInt values.
function sniffTimes(queries) {
  return queries.map((query) => {
    const [n, s, p, k] = query.map(BigInt);
    if (n === 1n) return k - 1n;
    const period = 2n * (n - 1n);
    const a = (p - 1n - (s - 1n) + period) % period;
    const b = (period - (p - 1n) - (s - 1n) + period) % period;
    const first = a < b ? a : b, second = a < b ? b : a;
    const size = a === b ? 1n : 2n;
    const offset = (k - 1n) % size === 0n ? first : second;
    return ((k - 1n) / size) * period + offset;
  });
}

const queries = [];
for (let i = 0; i < data[0]; i++) queries.push(data.slice(1 + 4 * i, 5 + 4 * i));
console.log(sniffTimes(queries).map(String).join("\n"));
