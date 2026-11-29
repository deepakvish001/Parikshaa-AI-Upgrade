// Tickets go up to 10^18, past Number's exact range (2^53, about 9 * 10^15). Two different
// tickets could then turn into the same Number. So the tickets stay strings: the input has no
// leading zeros, so 2 equal tickets are always the same text. (BigInt keys would work too.)
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const seen = new Set();
let answer = "NONE";
for (let i = 1; i <= n; i++) {
  const t = data[i];
  if (seen.has(t)) {
    answer = t;
    break;
  }
  seen.add(t);
}
process.stdout.write(answer + "\n");
