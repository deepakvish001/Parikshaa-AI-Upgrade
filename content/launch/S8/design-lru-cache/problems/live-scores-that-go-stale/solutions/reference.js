const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Chain {
  // A circle through node 0: nxt[0] is the oldest.
  constructor() {
    this.prv = new Int32Array(100001);
    this.nxt = new Int32Array(100001);
  }
  takeOut(x) {
    this.nxt[this.prv[x]] = this.nxt[x];
    this.prv[this.nxt[x]] = this.prv[x];
  }
  putLast(x) {
    this.nxt[x] = 0;
    this.prv[x] = this.prv[0];
    this.nxt[this.prv[0]] = x;
    this.prv[0] = x;
  }
}

class LiveScores {
  constructor(capacity, life) {
    this.capacity = capacity;
    this.life = life;
    this.stored = 0;
    this.score = new Int32Array(100001);
    this.ends = new Int32Array(100001); // 0 means not stored
    this.used = new Chain();
    this.saved = new Chain();
  }
  drop(match) {
    this.used.takeOut(match);
    this.saved.takeOut(match);
    this.ends[match] = 0;
    this.stored--;
  }
  dropStale(t) {
    const saved = this.saved;
    while (saved.nxt[0] && this.ends[saved.nxt[0]] <= t) this.drop(saved.nxt[0]);
  }
  save(t, match, score) {
    this.dropStale(t);
    if (this.ends[match]) this.drop(match);
    else if (this.stored === this.capacity) this.drop(this.used.nxt[0]);
    this.score[match] = score;
    this.ends[match] = t + this.life;
    this.used.putLast(match);
    this.saved.putLast(match);
    this.stored++;
  }
  read(t, match) {
    this.dropStale(t);
    if (!this.ends[match]) return -1;
    this.used.takeOut(match);
    this.used.putLast(match);
    return this.score[match];
  }
  alive(t) {
    this.dropStale(t);
    return this.stored;
  }
}

let at = 0;
const next = () => Number(data[at++]);
const app = new LiveScores(next(), next());
let q = next();
const out = [];
while (q--) {
  const op = data[at++];
  const t = next();
  if (op === "C") out.push(app.alive(t));
  else if (op === "R") out.push(app.read(t, next()));
  else app.save(t, next(), next());
}
console.log(out.join("\n"));
