const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The spike is a stack. pre[i] is the total of the bottom i slips, so pre[0] = 0.
// Totals stay below 2^53 (about 6 * 10^13 at most), so a Number is exact.
const slips = [];
const pre = [0];

function pushSlip(x) {
  slips.push(x);
  pre.push(pre[pre.length - 1] + x);
}

function pullSlip() {
  if (slips.length === 0) return; // an empty spike: nothing happens
  slips.pop();
  pre.pop();
}

function topTotal(k) {
  const s = slips.length;
  const take = Math.min(k, s); // fewer than k slips: take all of them
  return pre[s] - pre[s - take];
}

const q = Number(data[0]);
let pos = 1;
const out = [];
for (let i = 0; i < q; i++) {
  const c = data[pos++];
  if (c === "+") {
    pushSlip(Number(data[pos++]));
  } else if (c === "-") {
    pullSlip();
  } else {
    out.push(String(topTotal(Number(data[pos++]))));
  }
}
process.stdout.write(out.join("\n") + "\n");
