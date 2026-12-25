const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i]: scale minutes and cut-off of lot i+1. Return [on-time count, moved lot or 0].
function jumpQueue(d, c) {
  const n = d.length;
  const top = 10001;
  const tree = new Int32Array(top + 1);
  const spare = [];
  let clock = 0, later = 0;
  for (let i = 0; i < n; i++) {
    clock += d[i];
    spare.push(c[i] - clock);
    if (spare[i] >= 0) later++;
  }
  let best = later, lot = 0, earlier = 0;
  for (let j = 0; j < n; j++) {
    if (spare[j] >= 0) later--;
    let below = 0;
    for (let at = d[j]; at > 0; at &= at - 1) below += tree[at];
    const got = later + earlier - below + (d[j] <= c[j] ? 1 : 0);
    if (got > best) { best = got; lot = j + 1; }
    if (spare[j] >= 0) {
      earlier++;
      for (let at = Math.min(spare[j], top - 1) + 1; at <= top; at += at & -at) tree[at]++;
    }
  }
  return [best, lot];
}

const n = data[0];
console.log(jumpQueue(data.slice(1, n + 1), data.slice(n + 1)).join(" "));
