const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// requests are BigInt values and n is a BigInt. Return the signed steps (BigInt).
function wheelTurns(n, requests) {
  let at = 0n;
  const turns = [];
  for (const v of requests) {
    const seat = BigInt(((Number(v) % Number(n)) + Number(n)) % Number(n));
    let d = (seat - at + n) % n;
    if (d > n - d) d -= n;
    at = seat;
    turns.push(d);
  }
  return turns;
}

const n = BigInt(data[0]);
const m = Number(data[1]);
console.log(wheelTurns(n, data.slice(2, 2 + m).map(BigInt)).join(" "));
