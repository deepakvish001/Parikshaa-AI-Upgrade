const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let at = 0;
const next = () => words[at++];

function pipe(...fns) {
  if (fns.length === 1) return fns[0];
  return fns.reduce((f, g) => (x) => g(f(x)));
}

function compose(...fns) {
  return (x) => fns.reduceRight((value, f) => f(value), x);
}

const kinds = {
  add: (v) => (x) => (x + v) % 10007,
  mul: (v) => (x) => (x * v) % 10007,
  sub: (v) => (x) => Math.max(0, x - v),
  cap: (v) => (x) => Math.min(x, v),
  div: (v) => (x) => Math.floor(x / v),
};
const n = Number(next());
const q = Number(next());
const machines = [];
for (let i = 0; i < n; i++) {
  const kind = next();
  machines.push(kinds[kind](Number(next())));
}
const out = [];
for (let i = 0; i < q; i++) {
  const join = next() === "P" ? pipe : compose;
  const k = Number(next());
  const parts = [];
  for (let j = 0; j < k; j++) parts.push(machines[Number(next())]);
  const line = join(...parts);
  machines.push(line);
  const t = Number(next());
  const results = [];
  for (let j = 0; j < t; j++) results.push(line(Number(next())));
  out.push(results.join(" "));
}
console.log(out.join("\n"));
