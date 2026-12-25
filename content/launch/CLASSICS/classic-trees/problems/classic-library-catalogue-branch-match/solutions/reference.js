const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function flatten(val, left, right) {
  const out = [], st = [1];
  while (st.length) {
    const x = st.pop();
    if (x === 0) { out.push(20001); continue; }
    out.push(val[x]);
    st.push(right[x], left[x]);
  }
  return out;
}

// Cards are 1..n and 1..m, card 1 is the top, 0 means no card. Return 1 or 0.
function isBranch(n, val, left, right, m, sval, sleft, sright) {
  const text = flatten(val, left, right), pat = flatten(sval, sleft, sright);
  const fail = new Array(pat.length).fill(0);
  for (let i = 1, k = 0; i < pat.length; i++) {
    while (k && pat[i] !== pat[k]) k = fail[k - 1];
    if (pat[i] === pat[k]) k++;
    fail[i] = k;
  }
  let got = 0;
  for (const x of text) {
    while (got && x !== pat[got]) got = fail[got - 1];
    if (x === pat[got]) got++;
    if (got === pat.length) return 1;
  }
  return 0;
}

const n = data[0], m = data[1];
let pos = 2;
const read = (size) => {
  const t = [[0], [0], [0]];
  for (let i = 0; i < size; i++) for (let j = 0; j < 3; j++) t[j].push(data[pos++]);
  return t;
};
const a = read(n), b = read(m);
console.log(isBranch(n, ...a, m, ...b));
