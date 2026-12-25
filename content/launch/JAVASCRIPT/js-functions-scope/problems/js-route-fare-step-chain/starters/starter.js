const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
let at = 0;
const word = () => data[at++];
const num = () => Number(data[at++]);
const n = num(), q = num();

// write makeRule(kind, x) and chain(rules)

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
