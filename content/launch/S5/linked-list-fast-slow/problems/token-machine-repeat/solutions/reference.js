const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// x * x can reach about 10^18, above 2^53, so a Number would lose digits: use BigInt.
function nextToken(x, c, m) {
  return (x * x + c) % m;
}

// Floyd on the sequence x0, f(x0), f(f(x0)), ... with f(x) = (x * x + c) mod m.
function repeatInfo(x0, c, m) {
  let slow = nextToken(x0, c, m);
  let fast = nextToken(nextToken(x0, c, m), c, m);
  while (slow !== fast) {
    slow = nextToken(slow, c, m);
    fast = nextToken(nextToken(fast, c, m), c, m);
  }
  let mu = 0;
  slow = x0;
  while (slow !== fast) {
    slow = nextToken(slow, c, m);
    fast = nextToken(fast, c, m);
    mu++;
  }
  let lam = 1;
  let cur = nextToken(slow, c, m);
  while (cur !== slow) {
    cur = nextToken(cur, c, m);
    lam++;
  }
  return [mu + lam, lam];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const m = BigInt(data[1 + 3 * q]);
  const c = BigInt(data[2 + 3 * q]);
  const x0 = BigInt(data[3 + 3 * q]);
  const [presses, lam] = repeatInfo(x0, c, m);
  out.push(`${presses} ${lam}`);
}
process.stdout.write(out.join("\n") + "\n");
