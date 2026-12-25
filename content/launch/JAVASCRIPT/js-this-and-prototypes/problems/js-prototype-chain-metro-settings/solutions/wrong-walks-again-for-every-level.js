function makeChild(parent) {
  return Object.create(parent);
}

function find(obj, key) {
  let steps = 0;
  let first = -1;
  let holders = 0;
  for (;;) {
    let o = obj;
    for (let i = 0; i < steps; i++) o = Object.getPrototypeOf(o);
    if (o === Object.prototype) break;
    if (Object.hasOwn(o, key)) {
      if (first < 0) first = steps;
      holders++;
    }
    steps++;
  }
  return holders ? [first, holders] : null;
}

function change(obj, key, d) {
  for (let o = obj; o !== Object.prototype; o = Object.getPrototypeOf(o)) {
    if (Object.hasOwn(o, key)) {
      o[key] += d;
      return;
    }
  }
}

function remove(obj, key) {
  if (!Object.hasOwn(obj, key)) return false;
  delete obj[key];
  return true;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
let pos = 0;
const next = () => data[pos++];
const q = Number(next());
const objects = [null, {}];
const stored = new Set();
const seen = (obj, key) => (stored.has(key) && obj[key] !== Object.prototype[key] ? obj[key] : "none");
const out = [];
for (let t = 0; t < q; t++) {
  const op = next();
  const obj = objects[Number(next())];
  if (op === "new") {
    objects.push(makeChild(obj));
    continue;
  }
  const key = next();
  if (op === "set") {
    stored.add(key);
    obj[key] = Number(next());
  } else if (op === "add") {
    change(obj, key, Number(next()));
    out.push(String(seen(obj, key)));
  } else if (op === "del") {
    const removed = remove(obj, key) ? 1 : 0;
    out.push(removed + " " + seen(obj, key));
  } else {
    const found = find(obj, key);
    out.push(found ? obj[key] + " " + found[0] + " " + found[1] : "none");
  }
}
process.stdout.write((out.length ? out.join("\n") : "done") + "\n");
