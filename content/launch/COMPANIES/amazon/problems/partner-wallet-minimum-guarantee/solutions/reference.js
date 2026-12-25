const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// open, pay, close and bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
class WalletBook {
  constructor() {
    this.where = new Map();
    this.up = [];
    this.value = [];
    this.size = [];
    this.heap = [];
    this.extra = 0;
    this.money = 0;
  }

  make(v, s) {
    const g = this.up.length;
    this.up.push(g);
    this.value.push(v);
    this.size.push(s);
    const h = this.heap, value = this.value;
    let at = h.length;
    h.push(g);
    while (at > 0 && value[h[(at - 1) >> 1]] > v) {
      h[at] = h[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    h[at] = g;
    return g;
  }

  pop() {
    const h = this.heap, value = this.value;
    const top = h[0], last = h.pop();
    let at = 0;
    while (2 * at + 1 < h.length) {
      let c = 2 * at + 1;
      if (c + 1 < h.length && value[h[c + 1]] < value[h[c]]) c++;
      if (value[h[c]] >= value[last]) break;
      h[at] = h[c];
      at = c;
    }
    if (h.length) h[at] = last;
    return top;
  }

  group(id) {
    const up = this.up;
    let g = this.where.get(id);
    while (up[g] !== g) {
      up[g] = up[up[g]];
      g = up[g];
    }
    this.where.set(id, g);
    return g;
  }

  open(id, x) {
    if (this.where.has(id)) return -2;
    this.where.set(id, this.make(x - this.extra, 1));
    this.money += x;
    return 0;
  }

  pay(id, x) {
    if (!this.where.has(id)) return -1;
    const g = this.group(id);
    const now = this.value[g] + this.extra + x;
    if (now < 0) return -3;
    this.size[g]--;
    this.where.set(id, this.make(now - this.extra, 1));
    this.money += x;
    return now;
  }

  close(id) {
    if (!this.where.has(id)) return -1;
    const g = this.group(id);
    const now = this.value[g] + this.extra;
    this.size[g]--;
    this.where.delete(id);
    this.money -= now;
    return now;
  }

  bal(id) {
    if (!this.where.has(id)) return -1;
    return this.value[this.group(id)] + this.extra;
  }

  // returns the number of open wallets
  bonus(v) {
    this.extra += v;
    this.money += v * this.where.size;
    return this.where.size;
  }

  // returns [wallets raised, money added]
  floor(f) {
    const target = f - this.extra;
    let raised = 0, added = 0;
    const low = [];
    while (this.heap.length && this.value[this.heap[0]] < target) {
      const g = this.pop();
      low.push(g);
      raised += this.size[g];
      added += this.size[g] * (target - this.value[g]);
    }
    if (raised) {
      const fresh = this.make(target, raised);
      for (const g of low) this.up[g] = fresh;
    }
    this.money += added;
    return [raised, added];
  }

  total() {
    return this.money;
  }
}

const book = new WalletBook();
const errors = { "-1": "UNKNOWN", "-2": "EXISTS", "-3": "LOW" };
const out = [];
let p = 2;
for (let id = 1; id <= Number(data[0]); id++) book.open(id, Number(data[p++])); // already open
for (let i = 0; i < Number(data[1]); i++) {
  const op = data[p++];
  if (op === "TOTAL") {
    out.push(String(book.total()));
    continue;
  }
  const a = Number(data[p++]);
  if (op === "BONUS") out.push(String(book.bonus(a)));
  else if (op === "FLOOR") out.push(book.floor(a).join(" "));
  else if (op === "OPEN") {
    const r = book.open(a, Number(data[p++]));
    out.push(r === 0 ? "OK" : errors[r]);
  } else {
    let r;
    if (op === "PAY") r = book.pay(a, Number(data[p++]));
    else if (op === "CLOSE") r = book.close(a);
    else r = book.bal(a);
    out.push(r < 0 ? errors[r] : String(r));
  }
}
console.log(out.join("\n"));
