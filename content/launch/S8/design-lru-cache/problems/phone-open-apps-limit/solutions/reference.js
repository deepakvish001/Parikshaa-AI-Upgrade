const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class OpenApps {
  // A circle through node 0: nxt[0] is the newest app, prv[0] the oldest.
  constructor(limit) {
    this.limit = limit;
    this.used = 0;
    this.prv = new Int32Array(100001);
    this.nxt = new Int32Array(100001);
    this.open = new Uint8Array(100001);
  }
  takeOut(x) {
    this.nxt[this.prv[x]] = this.nxt[x];
    this.prv[this.nxt[x]] = this.prv[x];
  }
  putFirst(x) {
    this.prv[x] = 0;
    this.nxt[x] = this.nxt[0];
    this.prv[this.nxt[0]] = x;
    this.nxt[0] = x;
  }
  openApp(app) {
    let closed = -1;
    if (this.open[app]) {
      this.takeOut(app);
      this.putFirst(app);
    } else {
      this.open[app] = 1;
      this.putFirst(app);
      this.used++;
      if (this.used > this.limit) {
        closed = this.prv[0];
        this.closeApp(closed);
      }
    }
    return closed;
  }
  closeApp(app) {
    if (!this.open[app]) return 0;
    this.takeOut(app);
    this.open[app] = 0;
    this.used--;
    return 1;
  }
  previousApp() {
    return this.used < 2 ? -1 : this.nxt[this.nxt[0]];
  }
}

let at = 0;
const phone = new OpenApps(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  if (op === "P") out.push(phone.previousApp());
  else if (op === "O") out.push(phone.openApp(Number(data[at++])));
  else out.push(phone.closeApp(Number(data[at++])));
}
console.log(out.join("\n"));
