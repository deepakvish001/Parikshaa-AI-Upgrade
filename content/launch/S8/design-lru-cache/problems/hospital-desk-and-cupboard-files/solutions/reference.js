const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class FileDesk {
  // Two circles: the desk goes through node 100001, the cupboard through 100002.
  constructor(d, c) {
    this.room = [0, d, c];
    this.used = [0, 0, 0];
    this.head = [0, 100001, 100002];
    this.prv = new Int32Array(100003);
    this.nxt = new Int32Array(100003);
    this.place = new Uint8Array(100003);
    for (const h of [100001, 100002]) this.prv[h] = this.nxt[h] = h;
  }
  takeOut(x) {
    this.nxt[this.prv[x]] = this.nxt[x];
    this.prv[this.nxt[x]] = this.prv[x];
    this.used[this.place[x]]--;
    this.place[x] = 0;
  }
  putFirst(place, x) {
    const head = this.head[place];
    this.prv[x] = head;
    this.nxt[x] = this.nxt[head];
    this.prv[this.nxt[head]] = x;
    this.nxt[head] = x;
    this.place[x] = place;
    this.used[place]++;
  }
  openFile(patient) {
    const where = this.place[patient];
    if (where) this.takeOut(patient);
    this.putFirst(1, patient);
    if (this.used[1] > this.room[1]) {
      const old = this.prv[this.head[1]];
      this.takeOut(old);
      this.putFirst(2, old);
      if (this.used[2] > this.room[2]) this.takeOut(this.prv[this.head[2]]);
    }
    return where;
  }
}

const [d, c, q] = data;
const files = new FileDesk(d, c);
const out = [];
for (let i = 0; i < q; i++) out.push(files.openFile(data[3 + i]));
console.log(out.join(" "));
