"use strict";
class LightBoard {
  constructor(n) {
    this.dimmer = new Uint8ClampedArray(n);
    this.counter = new Uint8Array(n);
    this.trim = new Int8Array(n);
  }
  set(i, x) {
    this.dimmer[i] = x;
    this.counter[i] = Math.floor(x);
    this.trim[i] = Math.floor(x);
  }
  add(i, x) {
    this.dimmer[i] += x;
    this.counter[i] = Math.floor(this.counter[i] + x);
    this.trim[i] = Math.floor(this.trim[i] + x);
  }
  read(i) {
    return [this.dimmer[i], this.counter[i], this.trim[i]];
  }
}

const t = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(t[0]), q = Number(t[1]);
const board = new LightBoard(n);
const out = [];
for (let k = 0; k < q; k++) {
  const op = t[2 + 3 * k], i = Number(t[3 + 3 * k]) - 1, x = Number(t[4 + 3 * k]);
  if (op === "SET") board.set(i, x);
  else board.add(i, x);
  out.push(board.read(i).join(" "));
}
console.log(out.join("\n"));
