const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// jets[i] lists the hit levels of one minute in increasing order. Return the fewest hauls, or -1.
function fewestHauls(m, start, jets) {
  const put = (out, a, b) => {
    const last = out[out.length - 1];
    if (last !== undefined && a <= last[1] + 1) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  };
  const full = (s) => s.length === 1 && s[0][0] === 1 && s[0][1] === m;
  let gaps = [];
  if (start > 1) gaps.push([1, start - 1]);
  if (start < m) gaps.push([start + 1, m]);
  let hauls = 0;
  for (const wet of jets) {
    let spans = [];
    let j = 0;
    for (const [from, to] of gaps) {
      const a = from > 1 ? from + 1 : 1;
      const b = to < m ? to - 1 : m;
      if (a > b) continue;
      while (j < wet.length && wet[j] < a) {
        put(spans, wet[j], wet[j]);
        j++;
      }
      put(spans, a, b);
    }
    for (; j < wet.length; j++) put(spans, wet[j], wet[j]);
    if (full(spans)) {
      hauls++;
      spans = [];
      for (const x of wet) put(spans, x, x);
      if (full(spans)) return -1;
    }
    gaps = spans;
  }
  return hauls;
}

const [m, t, start] = data;
const jets = [];
let at = 3;
for (let i = 0; i < t; i++) {
  const c = data[at];
  jets.push(data.slice(at + 1, at + 1 + c));
  at += 1 + c;
}
console.log(String(fewestHauls(m, start, jets)));
