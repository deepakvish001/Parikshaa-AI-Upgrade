const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Ledger {
  constructor(n) {
    this.bal = new Array(n + 1).fill(0);
    this.size = 1;
    while (this.size < n) this.size *= 2;
    this.tree = new Int32Array(2 * this.size);
    for (let i = 0; i < n; i++) this.tree[this.size + i] = i + 1;
    for (let node = this.size - 1; node > 0; node--) this.tree[node] = this.tree[2 * node];
    this.sends = [];
    this.log = [];
    this.marks = [];
    this.named = new Map();
  }

  change(a, by) {
    const bal = this.bal;
    const tree = this.tree;
    bal[a] += by;
    for (let node = (this.size + a - 1) >> 1; node > 0; node >>= 1) {
      const left = tree[2 * node];
      const right = tree[2 * node + 1];
      tree[node] = right && bal[right] > bal[left] ? right : left;
    }
  }

  findMark(name) {
    const list = this.named.get(name);
    return list && list.length ? list[list.length - 1] : -1;
  }

  cutMarks(keep) {
    while (this.marks.length > keep) this.named.get(this.marks.pop().name).pop();
  }

  cash(a, x) {
    this.change(a, x);
    return String(this.bal[a]);
  }

  send(a, b, x) {
    if (a === b) return "ERROR same_account";
    if (this.bal[a] < x) return "ERROR low_balance";
    this.change(a, -x);
    this.change(b, x);
    this.sends.push({ a, b, x, done: true });
    this.log.push([0, this.sends.length - 1]);
    return `OK ${this.sends.length}`;
  }

  reverse(id) {
    const s = this.sends[id - 1];
    if (!s || !s.done) return "ERROR no_transfer";
    if (this.bal[s.b] < s.x) return "ERROR low_balance";
    this.change(s.b, -s.x);
    this.change(s.a, s.x);
    s.done = false;
    this.log.push([1, id - 1]);
    return "OK";
  }

  mark(name) {
    if (!this.named.has(name)) this.named.set(name, []);
    this.named.get(name).push(this.marks.length);
    this.marks.push({ name, length: this.log.length });
    return "OK";
  }

  back(name) {
    const at = this.findMark(name);
    if (at < 0) return "ERROR no_mark";
    const length = this.marks[at].length;
    this.cutMarks(at + 1);
    let undone = 0;
    while (this.log.length > length) {
      const [kind, i] = this.log.pop();
      const s = this.sends[i];
      const x = kind === 0 ? s.x : -s.x;
      this.change(s.b, -x);
      this.change(s.a, x);
      s.done = kind === 1;
      undone++;
    }
    return `OK ${undone}`;
  }

  drop(name) {
    const at = this.findMark(name);
    if (at < 0) return "ERROR no_mark";
    this.cutMarks(at);
    return "OK";
  }

  balance(a) {
    return String(this.bal[a]);
  }

  rich() {
    return `${this.tree[1]} ${this.bal[this.tree[1]]}`;
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(data[at++]);
const n = num();
let q = num();
const ledger = new Ledger(n);
const out = [];
while (q-- > 0) {
  const command = next();
  if (command === "CASH") {
    const a = num();
    out.push(ledger.cash(a, num()));
  } else if (command === "SEND") {
    const a = num();
    const b = num();
    out.push(ledger.send(a, b, num()));
  } else if (command === "REVERSE") out.push(ledger.reverse(num()));
  else if (command === "MARK") out.push(ledger.mark(next()));
  else if (command === "BACK") out.push(ledger.back(next()));
  else if (command === "DROP") out.push(ledger.drop(next()));
  else if (command === "BALANCE") out.push(ledger.balance(num()));
  else out.push(ledger.rich());
}
console.log(out.join("\n"));
