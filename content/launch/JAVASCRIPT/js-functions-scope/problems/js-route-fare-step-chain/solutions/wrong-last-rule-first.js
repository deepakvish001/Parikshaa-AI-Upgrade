const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const word = () => data[at++];
const num = () => Number(data[at++]);
const n = num(), q = num();

function makeRule(kind, x) {
  if (kind === "add") return (p) => p + x;
  if (kind === "atmost") return (p) => Math.min(p, x);
  if (kind === "atleast") return (p) => Math.max(p, x);
  return (p) => Math.ceil(p / x) * x;
}

function chain(rules) {
  return (price) => {
    let p = price;
    for (let i = rules.length - 1; i >= 0; i--) p = rules[i](p);
    return p;
  };
}

const rules = [];
for (let i = 0; i < n; i++) {
  const kind = word();
  rules.push(makeRule(kind, num()));
}
const out = [];
for (let j = 0; j < q; j++) {
  const l = num(), r = num(), price = num();
  let seen = "none";
  const note = (p) => {
    seen = p;
    return p;
  };
  const run = chain([...rules.slice(l - 1, r), note]);
  const result = run(price);
  out.push((result + 0) + " " + (seen === "none" ? seen : seen + 0));
}
console.log(out.join("\n"));
