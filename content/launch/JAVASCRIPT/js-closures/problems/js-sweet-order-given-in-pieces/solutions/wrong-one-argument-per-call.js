const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

function curry(fn) {
  const collect = (got) => (...more) => {
    const all = got.concat(more.slice(0, 1));
    return all.length >= fn.length ? fn(...all) : collect(all);
  };
  return collect([]);
}

const orders = [
  null,
  (a) => a,
  (a, b) => a + 2 * b,
  (a, b, c) => a + 2 * b + 3 * c,
  (a, b, c, d) => a + 2 * b + 3 * c + 4 * d,
  (a, b, c, d, e) => a + 2 * b + 3 * c + 4 * d + 5 * e,
];
const k = next();
const q = next();
const waiting = [curry(orders[k])];
const out = [];
for (let i = 0; i < q; i++) {
  const j = next();
  const m = next();
  const args = [];
  for (let t = 0; t < m; t++) args.push(next());
  const result = waiting[j](...args);
  if (typeof result === "function") {
    waiting.push(result);
    out.push("wait");
  } else {
    out.push(String(result));
  }
}
console.log(out.join("\n"));
