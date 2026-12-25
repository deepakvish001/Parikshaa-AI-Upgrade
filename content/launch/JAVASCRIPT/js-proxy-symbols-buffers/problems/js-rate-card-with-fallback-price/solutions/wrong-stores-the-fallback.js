const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

function withFallback(card, fallback) {
  return new Proxy(card, {
    get(target, name, receiver) {
      if (Reflect.has(target, name)) return Reflect.get(target, name, receiver);
      const price = fallback(name);
      Reflect.set(target, name, price);
      return price;
    },
  });
}

const value = (text) => (text === "none" ? undefined : Number(text));
const show = (v) => (v === undefined ? "none" : String(v));
const base = Number(next());
const m = Number(next());
const q = Number(next());
const head = Object.create(null);
const branch = Object.create(head);
for (let i = 0; i < m; i++) {
  const where = next();
  const name = next();
  (where === "h" ? head : branch)[name] = value(next());
}
let calls = 0;
const view = withFallback(branch, (name) => {
  calls++;
  return base * name.length;
});
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  const name = next();
  if (op === "get") out.push(show(view[name]));
  else if (op === "set") view[name] = value(next());
  else if (op === "head") head[name] = value(next());
  else if (op === "del") delete view[name];
  else out.push(name in view ? "yes" : "no");
}
out.push(`calls ${calls}`);
out.push(["own", ...Object.keys(branch).map((k) => `${k}=${show(branch[k])}`)].join(" "));
console.log(out.join("\n"));
