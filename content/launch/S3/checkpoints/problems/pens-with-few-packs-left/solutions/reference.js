const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestPens(n, a, m, b, s) {
  const [N, A, M, B, S] = [n,a,m,b,s].map(BigInt);
  let best = N * A;
  for (let packs of [N / M, (N + M - 1n) / M]) {
    if (packs > S) packs = S;
    const rest = N - packs * M;
    const cost = packs * B + (rest > 0n ? rest : 0n) * A;
    if (cost < best) best = cost;
  }
  return best;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(String(cheapestPens(...data.slice(1 + 5 * i, 6 + 5 * i))));
}
console.log(out.join("\n"));
