Function.prototype.myBind = function (counter, ...preset) {
  const original = this;
  return function (...later) {
    const all = later.slice();
    for (let i = preset.length - 1; i >= 0; i--) all.unshift(preset[i]);
    return original.apply(counter, all);
  };
};

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
let pos = 0;
const next = () => data[pos++];
const n = Number(next());
const q = Number(next());
const counters = [null];
for (let i = 1; i <= n; i++) counters.push({ id: i, orders: 0, money: 0 });

function bill(...items) {
  let code = 0;
  let total = 0;
  for (const x of items) {
    total += x;
    code = (code * 31 + x) % 1000003;
  }
  this.orders += 1;
  this.money += total;
  return this.id + " " + this.orders + " " + this.money + " " + items.length + " " + code;
}

const nativeBind = Function.prototype.bind;
delete Function.prototype.bind;
const buttons = [bill];
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  const f = Number(next());
  const c = op === "run" ? 0 : Number(next());
  const k = Number(next());
  const items = [];
  for (let j = 0; j < k; j++) items.push(Number(next()));
  if (op === "bind") {
    buttons.push(buttons[f].myBind(counters[c], ...items));
  } else if (op === "run") {
    const press = buttons[f];
    out.push(press(...items));
  } else {
    counters[c].quick = buttons[f];
    out.push(counters[c].quick(...items));
  }
}
Function.prototype.bind = nativeBind;
process.stdout.write((out.length ? out.join("\n") : "none") + "\n");
