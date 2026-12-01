const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// 1 + 2 + ... + n = n(n + 1) / 2. Take away the tickets we have: what is left is the
// lost one. The sums stay below 2^53, so plain numbers are exact.
function findMissing(n, tickets) {
  const expected = (n * (n + 1)) / 2;
  let total = 0;
  for (let i = 0; i < tickets.length; i++) total += tickets[i];
  return expected - total;
}

const n = Number(data[0]);
const tickets = new Array(n - 1);
for (let i = 0; i < n - 1; i++) tickets[i] = Number(data[1 + i]);
process.stdout.write(findMissing(n, tickets) + "\n");
