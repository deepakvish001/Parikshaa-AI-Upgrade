const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Cloakroom {
  constructor(size) {
    this.size = size;
    this.shelf = new Map(); // token -> [end, use, bag, d]
    this.order = []; // heap of [end, use, token]
    this.uses = 0;
  }
  less(a, b) {
    return a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1];
  }
  push(e) {
    const h = this.order;
    let i = h.length;
    h.push(e);
    while (i > 0 && this.less(e, h[(i - 1) >> 1])) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = e;
  }
  pop() {
    const h = this.order;
    const e = h.pop();
    if (h.length === 0) return;
    let i = 0;
    while (2 * i + 1 < h.length) {
      let c = 2 * i + 1;
      if (c + 1 < h.length && this.less(h[c + 1], h[c])) c++;
      if (!this.less(h[c], e)) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = e;
  }
  fresh() {
    while (this.order.length > 0) {
      const found = this.shelf.get(this.order[0][2]);
      if (found !== undefined && found[1] === this.order[0][1]) return true;
      this.pop();
    }
    return false;
  }
  clean(t) {
    while (this.fresh() && this.order[0][0] <= t) {
      this.shelf.delete(this.order[0][2]);
      this.pop();
    }
  }
  store(t, token, bag, d) {
    this.uses++;
    this.shelf.set(token, [t + d, this.uses, bag, d]);
    this.push([t + d, this.uses, token]);
  }
  put(t, token, bag, d) {
    this.clean(t);
    let answer = "OK";
    if (!this.shelf.has(token) && this.shelf.size === this.size) {
      this.fresh();
      const victim = this.order[0][2];
      this.shelf.delete(victim);
      answer = `OUT ${victim}`;
    }
    this.store(t, token, bag, d);
    return answer;
  }
  get(t, token) {
    this.clean(t);
    const found = this.shelf.get(token);
    if (found === undefined) return "NONE";
    this.store(t, token, found[2], found[3]);
    return String(found[2]);
  }
  take(t, token) {
    this.clean(t);
    const found = this.shelf.get(token);
    if (found === undefined) return "NONE";
    this.shelf.delete(token);
    return String(found[2]);
  }
  count(t) {
    this.clean(t);
    return String(this.shelf.size);
  }
}

const q = Number(data[1]);
const room = new Cloakroom(Number(data[0]));
const out = [];
for (let i = 0, at = 2; i < q; i++) {
  const op = data[at];
  const t = Number(data[at + 1]);
  at += 2;
  if (op === "COUNT") {
    out.push(room.count(t));
  } else if (op === "PUT") {
    out.push(room.put(t, Number(data[at]), Number(data[at + 1]), Number(data[at + 2])));
    at += 3;
  } else {
    out.push(op === "GET" ? room.get(t, Number(data[at])) : room.take(t, Number(data[at])));
    at += 1;
  }
}
console.log(out.join("\n"));
