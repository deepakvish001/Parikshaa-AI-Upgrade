const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The closed road is kept as disjoint stretches in two sorted arrays (starts, ends).
// Closed stretches that touch are always joined, so the ends are sorted too.
function closureRegister(ops) {
  const starts = [], ends = [];
  let total = 0;
  const out = [];
  // number of stretches with start <= x (strict false) or start < x (strict true)
  function countStarts(x, strict) {
    let lo = 0, hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (strict ? starts[mid] < x : starts[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
  }
  function replaceRun(lo, hi, ns, ne) {
    for (let j = lo; j < hi; j++) total -= ends[j] - starts[j];
    for (let j = 0; j < ns.length; j++) total += ne[j] - ns[j];
    starts.splice(lo, hi - lo, ...ns);
    ends.splice(lo, hi - lo, ...ne);
  }
  for (const op of ops) {
    if (op[0] === "C") {
      let l = op[1], r = op[2];
      const hi = countStarts(r, false);
      let lo = hi;
      while (lo > 0 && ends[lo - 1] >= l) lo--;
      if (lo < hi) {
        l = Math.min(l, starts[lo]);
        r = Math.max(r, ends[hi - 1]);
      }
      replaceRun(lo, hi, [l], [r]);
      out.push(starts.length + " " + total);
    } else if (op[0] === "O") {
      const l = op[1], r = op[2];
      const hi = countStarts(r, true);
      let lo = hi;
      while (lo > 0 && ends[lo - 1] > l) lo--;
      if (lo < hi) {
        const ns = [], ne = [];
        if (starts[lo] < l) { ns.push(starts[lo]); ne.push(l); }
        if (ends[hi - 1] > r) { ns.push(r); ne.push(ends[hi - 1]); }
        replaceRun(lo, hi, ns, ne);
      }
      out.push(starts.length + " " + total);
    } else {
      const p = op[1];
      const i = countStarts(p, false) - 1;
      out.push(i >= 0 && ends[i] > p ? starts[i] + " " + ends[i] : "-1");
    }
  }
  return out;
}

let pos = 0;
const q = Number(data[pos++]);
const ops = [];
for (let k = 0; k < q; k++) {
  const kind = data[pos++];
  if (kind === "Q") ops.push([kind, Number(data[pos++])]);
  else { ops.push([kind, Number(data[pos]), Number(data[pos + 1])]); pos += 2; }
}
process.stdout.write(closureRegister(ops).join("\n") + "\n");
