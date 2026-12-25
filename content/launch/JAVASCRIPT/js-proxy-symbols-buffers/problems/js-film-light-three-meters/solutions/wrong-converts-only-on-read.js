"use strict";
class LightBoard {
  constructor(n) {
    this.total = new Float64Array(n);
  }
  set(i, x) {
    this.total[i] = x;
  }
  add(i, x) {
    this.total[i] += x;
  }
  read(i) {
    const v = this.total[i];
    return [Uint8ClampedArray.of(v)[0], Uint8Array.of(v)[0], Int8Array.of(v)[0]];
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
