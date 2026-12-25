const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// stall i earns a[i] a crate, order j moves b[j] crates. Return [largest, smallest] as BigInt.
function bestAndWorst(n, m, a, b) {
  const stalls = Float64Array.from(a).sort();
  const answers = [];
  for (const sign of [1, -1]) {
    const orders = Float64Array.from(b, (y) => sign * y).sort();
    let total = 0n;
    for (let j = 0; j < m; j++) {
      const stall = orders[j] < 0 ? stalls[j] : stalls[n - m + j];
      total += BigInt(stall) * BigInt(orders[j]);
    }
    answers.push(BigInt(sign) * total);
  }
  return answers;
}

const n = data[0], m = data[1];
console.log(bestAndWorst(n, m, data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m)).join(" "));
