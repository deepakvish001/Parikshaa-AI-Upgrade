const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the smallest house position p with 2 * (weight at positions <= p) >= W.
// Weighted quickselect on copies: random pivot, three-way split, keep the side with the answer.
function weightedMedian(xsIn, wsIn) {
  const xs = xsIn.slice(), ws = wsIn.slice();
  let totalW = 0;
  for (const w of ws) totalW += w;
  let acc = 0;
  let lo = 0, hi = xs.length - 1;
  while (true) {
    const v = xs[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (xs[i] < v) {
        let t = xs[lt]; xs[lt] = xs[i]; xs[i] = t;
        t = ws[lt]; ws[lt] = ws[i]; ws[i] = t;
        lt++; i++;
      } else if (xs[i] > v) {
        let t = xs[gt]; xs[gt] = xs[i]; xs[i] = t;
        t = ws[gt]; ws[gt] = ws[i]; ws[i] = t;
        gt--;
      } else {
        i++;
      }
    }
    let wLess = 0, wEqual = 0;
    for (let j = lo; j < lt; j++) wLess += ws[j];
    for (let j = lt; j <= gt; j++) wEqual += ws[j];
    if (2 * (acc + wLess) >= totalW) hi = lt - 1;
    else if (2 * (acc + wLess + wEqual) >= totalW) return v;
    else {
      acc += wLess + wEqual;
      lo = gt + 1;
    }
  }
}

// Return the sum of w * |x - p|. It can reach 2 * 10^18, past 2^53, so it is a BigInt.
function totalWalk(xs, ws, p) {
  let total = 0n;
  for (let i = 0; i < xs.length; i++) {
    total += BigInt(ws[i]) * BigInt(Math.abs(xs[i] - p));
  }
  return total;
}

const n = Number(data[0]);
const xs = new Array(n), ws = new Array(n);
for (let i = 0; i < n; i++) {
  xs[i] = Number(data[1 + 2 * i]);
  ws[i] = Number(data[2 + 2 * i]);
}
const p = weightedMedian(xs, ws);
process.stdout.write(p + " " + totalWalk(xs, ws, p).toString() + "\n");
