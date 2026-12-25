const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let at = 0;
const next = () => words[at++];
const HOLE = Symbol("hole");

function partial(fn, ...preset) {
  return (...later) => {
    let used = 0;
    for (let i = 0; i < preset.length; i++) if (preset[i] === HOLE && used < later.length) preset[i] = later[used++];
    const args = preset.map((item) => (item === HOLE ? undefined : item));
    return fn(...args, ...later.slice(used));
  };
}

const made = [(...args) => args];
const q = Number(next());
const out = [];
for (let i = 0; i < q; i++) {
  const type = next();
  const j = Number(next());
  const k = Number(next());
  const items = [];
  for (let t = 0; t < k; t++) {
    const word = next();
    items.push(word === "_" ? HOLE : Number(word));
  }
  if (type === "B") {
    made.push(partial(made[j], ...items));
  } else {
    const got = made[j](...items);
    out.push(got.length === 0 ? "-" : got.map((a) => (a === undefined ? "x" : String(a))).join(" "));
  }
}
console.log(out.join("\n"));
