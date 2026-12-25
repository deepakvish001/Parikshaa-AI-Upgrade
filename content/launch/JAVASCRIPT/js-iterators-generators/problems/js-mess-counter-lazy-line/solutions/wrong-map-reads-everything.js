const lines = require("fs").readFileSync(0, "utf8").split("\n");

function* lazyMap(source, f) {
  yield* Array.from(source, (x) => f(x));
}

function* lazyFilter(source, keep) {
  for (const x of source) {
    if (keep(x)) yield x;
  }
}

function* lazyTake(source, k) {
  if (k === 0) return;
  let given = 0;
  for (const x of source) {
    yield x;
    if (++given === k) return;
  }
}

const n = Number(lines[0]);
const tokens = lines[1].split(" ").filter(Boolean).map(Number);
let pulled = 0;
let line = {
  next() {
    if (pulled < n) return { value: tokens[pulled++], done: false };
    return { value: undefined, done: true };
  },
  [Symbol.iterator]() {
    return this;
  },
};
const m = Number(lines[2]);
for (let i = 0; i < m; i++) {
  const [kind, a, b] = lines[3 + i].split(" ");
  const x = Number(a);
  const r = Number(b);
  if (kind === "add") line = lazyMap(line, (v) => v + x);
  else if (kind === "times") line = lazyMap(line, (v) => v * x);
  else if (kind === "keep") line = lazyFilter(line, (v) => ((v % x) + x) % x === r);
  else line = lazyTake(line, x);
}
const w = Number(lines[3 + m]);
const out = [];
if (w > 0) {
  let given = 0;
  for (const value of line) {
    out.push((value + 0) + " " + pulled);
    if (++given === w) break;
  }
}
out.push("pulled " + pulled);
console.log(out.join("\n"));
