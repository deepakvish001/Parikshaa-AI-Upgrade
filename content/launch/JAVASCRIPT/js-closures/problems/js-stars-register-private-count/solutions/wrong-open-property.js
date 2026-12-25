function makeRegister() {
  return {
    stars: 0,
    add() {
      this.stars += 1;
      return this.stars;
    },
    remove() {
      if (this.stars > 0) this.stars -= 1;
      return this.stars;
    },
    count() {
      return this.stars;
    },
  };
}

function prank(register, v) {
  for (const key of Object.keys(register)) {
    if (typeof register[key] !== "function") register[key] = v;
  }
  register.stars = v;
  register.total = v;
  register.value = v;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const n = data[at++];
const q = data[at++];
const registers = [null];
for (let i = 0; i < n; i++) registers.push(makeRegister());
const out = [];
for (let i = 0; i < q; i++) {
  const op = data[at++];
  const register = registers[data[at++]];
  if (op === 1) out.push(register.add());
  else if (op === 2) out.push(register.remove());
  else {
    prank(register, data[at++]);
    out.push(register.count());
  }
}
console.log(out.join("\n"));
