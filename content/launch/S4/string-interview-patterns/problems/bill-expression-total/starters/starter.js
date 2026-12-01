const lines = require("fs").readFileSync(0, "utf8").split("\n");

function evaluate(s) {
  // TODO: return the value of the bill line s (numbers, + - *, spaces; * before + and -).
  // Values reach 10^18, beyond 2^53: use BigInt.
  return 0n;
}

const t = parseInt(lines[0], 10);
const out = [];
for (let k = 1; k <= t; k++) out.push(evaluate(lines[k].replace(/\r$/, "")).toString());
process.stdout.write(out.join("\n") + "\n");
