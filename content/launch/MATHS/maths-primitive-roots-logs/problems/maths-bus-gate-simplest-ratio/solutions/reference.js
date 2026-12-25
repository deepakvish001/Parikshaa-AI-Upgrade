const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a, b, c, d are BigInt. Return [p, q, moves] for the simplest fraction in [a/b, c/d).
function gateRatio(a, b, c, d) {
  let lp = 0n;
  let lq = 1n;
  let rp = 1n;
  let rq = 0n;
  let moves = 0n;
  while (true) {
    const mp = lp + rp;
    const mq = lq + rq;
    let k;
    if (mp * b < a * mq) {
      k = (a * lq - lp * b - 1n) / (rp * b - a * rq);
      lp += k * rp;
      lq += k * rq;
    } else if (mp * d >= c * mq) {
      k = (rp * d - c * rq) / (c * lq - lp * d);
      rp += k * lp;
      rq += k * lq;
    } else {
      return [mp, mq, moves];
    }
    moves += k;
  }
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(gateRatio(...data.slice(4 * i + 1, 4 * i + 5).map(BigInt)).join(" "));
console.log(out.join("\n"));
