function myNew(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype);
  const list = [];
  for (let rest = args; rest.length; rest = rest.slice(1)) list.push(rest[0]);
  const result = Ctor.apply(obj, list);
  const isObject = result !== null && (typeof result === "object" || typeof result === "function");
  return isObject ? result : obj;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
let pos = 0;
const next = () => data[pos++];

function noNew(target) {
  if (target) throw new Error("new is not allowed");
}
const cards = new Map();
function Ticket(seat, fee) {
  noNew(new.target);
  this.a = seat;
  this.b = fee;
}
function Member(card, fee) {
  noNew(new.target);
  if (cards.has(card)) return cards.get(card);
  this.a = card;
  this.b = fee;
  cards.set(card, this);
}
function Stamp(value) {
  noNew(new.target);
  this.a = value;
  this.b = 0;
  if (value % 3 === 0) return null;
  return value % 3 === 1 ? value + 1 : "inked";
}
function Guide(room) {
  noNew(new.target);
  this.a = room;
  if (room % 2) return () => room * 2;
  return [room, room + 1];
}
function Hall(...items) {
  noNew(new.target);
  let s = 0;
  for (const x of items) s += x;
  this.a = items.length;
  this.b = s;
}

const kinds = [null, Ticket, Member, Stamp, Guide, Hall];
function total() {
  return this.a + this.b;
}
Ticket.prototype = { total, tag: 0 };
for (let t = 2; t <= 5; t++) {
  kinds[t].prototype.total = total;
  kinds[t].prototype.tag = 0;
}

function describe(r) {
  if (r === null) return "null";
  if (typeof r === "function") return "fn " + r();
  if (Array.isArray(r)) return "list " + r.join(" ");
  const proto = Object.getPrototypeOf(r);
  let kind = 0;
  for (let t = 1; t <= 5; t++) if (proto === kinds[t].prototype) kind = t;
  const sum = typeof r.total === "function" ? r.total() : "-";
  return kind + " " + sum + " " + r.tag + " " + Object.keys(r).length;
}

const q = Number(next());
const records = [];
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  if (op === "tag") {
    const t = Number(next());
    kinds[t].prototype.tag = Number(next());
  } else if (op === "show") {
    out.push(describe(records[Number(next()) - 1]));
  } else {
    const t = Number(next());
    const k = Number(next());
    const args = [];
    for (let j = 0; j < k; j++) args.push(Number(next()));
    const record = myNew(kinds[t], ...args);
    records.push(record);
    out.push(describe(record));
  }
}
process.stdout.write((out.length ? out.join("\n") : "closed") + "\n");
