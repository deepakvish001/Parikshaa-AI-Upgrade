const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPrizes(m, c, w, p) {
  const tickets = BigInt((m - (m % c)) / c) * BigInt(w);
  return [tickets / BigInt(p), tickets % BigInt(p)];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [m,c,w,p] = data.slice(1 + 4 * i, 5 + 4 * i);
  out.push(countPrizes(m, c, w, p).join(" "));
}
console.log(out.join("\n"));
