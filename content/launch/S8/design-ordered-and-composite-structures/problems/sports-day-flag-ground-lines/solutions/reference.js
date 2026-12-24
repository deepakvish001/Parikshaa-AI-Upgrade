const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FlagGround {
  constructor(n) {
    this.n = n;
    this.flags = new Uint8Array(n * n);
    this.cnt = [null, new Int32Array(2 * n + 2), new Int32Array(2 * n + 2)];
    this.full = [0, 0, 0];
  }
  change(row, col, team, delta) {
    const n = this.n;
    const lines = [row - 1, n + col - 1, row === col ? 2 * n : -1, row + col === n + 1 ? 2 * n + 1 : -1];
    for (const line of lines) {
      if (line < 0) continue;
      const old = this.cnt[team][line];
      this.full[team] += (old + delta === n ? 1 : 0) - (old === n ? 1 : 0);
      this.cnt[team][line] = old + delta;
    }
  }
  place(row, col, team) {
    const at = (row - 1) * this.n + col - 1;
    const old = this.flags[at];
    if (old !== team) {
      if (old) this.change(row, col, old, -1);
      this.flags[at] = team;
      this.change(row, col, team, 1);
    }
    return this.full[team];
  }
  lift(row, col) {
    const at = (row - 1) * this.n + col - 1;
    const old = this.flags[at];
    if (!old) return 0;
    const before = this.full[old];
    this.flags[at] = 0;
    this.change(row, col, old, -1);
    return before - this.full[old];
  }
}

let i = 0;
const n = Number(data[i++]);
let q = Number(data[i++]);
const ground = new FlagGround(n);
const out = [];
while (q--) {
  const op = data[i++];
  const row = Number(data[i++]);
  const col = Number(data[i++]);
  out.push(op === "P" ? ground.place(row, col, Number(data[i++])) : ground.lift(row, col));
}
console.log(out.join("\n"));
