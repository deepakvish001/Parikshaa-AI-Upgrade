const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the grams recorded by the actions of type 2.
function bowlLog(kind, a, b) {
  const grams = [], extra = [], taken = [];
  for (let i = 0; i < kind.length; i++) {
    if (kind[i] === 1) {
      grams.push(a[i]);
      extra.push(0);
    } else if (kind[i] === 2) {
      if (grams.length === 0) {
        taken.push(-1);
        continue;
      }
      const carry = extra.pop();
      taken.push(grams.pop() + carry);
      if (extra.length > 0) extra[extra.length - 1] += carry;
    } else if (grams.length > 0) {
      extra[extra.length - 1] += b[i];
      if (a[i] < extra.length) extra[extra.length - 1 - a[i]] -= b[i];
    }
  }
  return taken;
}

const q = data[0];
const kind = [], a = [], b = [];
let at = 1;
for (let i = 0; i < q; i++) {
  const t = data[at++];
  kind.push(t);
  a.push(t !== 2 ? data[at++] : 0);
  b.push(t === 3 ? data[at++] : 0);
}
console.log(bowlLog(kind, a, b).join("\n"));
