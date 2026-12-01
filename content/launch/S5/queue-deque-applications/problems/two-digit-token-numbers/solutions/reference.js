const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a < b. A queue hands out the numbers in increasing order: shorter numbers first,
// and among numbers of one length, the one with the smaller start first.
// The 100000-th number has 16 digits, more than a JavaScript number holds exactly (2^53),
// so the tokens are kept as strings: appending a digit is string + digit.
function buildTokens(a, b, m) {
  const q = [String(a), String(b)];
  let head = 0;
  const tokens = [];
  while (tokens.length < m) {
    const x = q[head++];
    tokens.push(x);
    q.push(x + a);
    q.push(x + b);
  }
  return tokens;
}

const d1 = Number(data[0]);
const d2 = Number(data[1]);
const t = Number(data[2]);
const a = Math.min(d1, d2);
const b = Math.max(d1, d2);
const ks = [];
let m = 0;
for (let i = 0; i < t; i++) {
  ks.push(Number(data[3 + i]));
  m = Math.max(m, ks[i]);
}
const tokens = buildTokens(a, b, m);
process.stdout.write(ks.map((k) => tokens[k - 1]).join("\n") + "\n");
