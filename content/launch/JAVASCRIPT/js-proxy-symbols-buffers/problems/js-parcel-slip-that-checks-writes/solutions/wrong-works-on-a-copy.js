const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

function guardSlip(slip, rules) {
  return new Proxy({ ...slip }, {
    set(target, name, value, receiver) {
      if (!Object.hasOwn(rules, name)) throw new ReferenceError("no such field");
      if (!Number.isInteger(value)) throw new TypeError("not a whole number");
      if (value < rules[name].min || value > rules[name].max) throw new RangeError("out of range");
      return Reflect.set(target, name, value, receiver);
    },
    deleteProperty() {
      throw new TypeError("a field cannot be removed");
    },
  });
}

const f = Number(next());
const q = Number(next());
const rules = {};
const slip = {};
for (let i = 0; i < f; i++) {
  const name = next();
  const min = Number(next());
  const max = Number(next());
  rules[name] = { min, max };
  slip[name] = Number(next());
}
const view = guardSlip(slip, rules);
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  const name = next();
  if (op === "get") {
    out.push(String(view[name]));
  } else if (op === "raw") {
    slip[name] = Number(next());
  } else {
    try {
      if (op === "drop") {
        delete view[name];
      } else {
        const text = next();
        view[name] = /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : text;
      }
      out.push("ok");
    } catch (error) {
      out.push(error.name);
    }
  }
}
out.push(Object.keys(slip).map((k) => `${k}=${slip[k]}`).join(" "));
console.log(out.join("\n"));
