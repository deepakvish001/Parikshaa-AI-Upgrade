const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTrek(k, v, p, w) {
  const n = v.length;
  const NEG = -1000000000;
  const shut = v.map((x) => [NEG, x]);
  const open = v.map((x) => [NEG, x]);
  for (let c = n - 1; c > 0; c--) {
    const u = p[c];
    const d = w[c];
    const a = shut[u];
    const ao = open[u];
    const b = shut[c];
    const bo = open[c];
    const size = Math.min(a.length + b.length - 2, k);
    const na = a.slice();
    const no = ao.slice();
    while (na.length < size + 1) {
      na.push(NEG);
      no.push(NEG);
    }
    for (let i = 1; i < a.length; i++) {
      for (let j = 1; j < b.length && i + j <= size; j++) {
        na[i + j] = Math.max(na[i + j], a[i] + b[j] - 2 * d);
        no[i + j] = Math.max(no[i + j], ao[i] + b[j] - 2 * d, a[i] + bo[j] - d);
      }
    }
    shut[u] = na;
    open[u] = no;
    shut[c] = null;
    open[c] = null;
  }
  return open[0][k];
}

const n = data[0];
const k = data[1];
const v = data.slice(2, 2 + n);
const p = [0];
const w = [0];
for (let i = 0; i < n - 1; i++) {
  p.push(data[2 + n + 2 * i] - 1);
  w.push(data[3 + n + 2 * i]);
}
console.log(bestTrek(k, v, p, w));
