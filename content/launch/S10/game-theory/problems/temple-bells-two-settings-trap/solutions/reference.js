const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a[i], b[i] (BigInt): the two settings of bell i + 1. Return [count, setting], or null when Meera cannot win.
function setBells(n, a, b) {
  const basis = new Array(61).fill(0n);
  const owner = new Array(61).fill(-1);
  const high = (x) => {
    const t = Number(x >> 30n);
    return t ? 61 - Math.clz32(t) : 31 - Math.clz32(Number(x));
  };
  let need = 0n;
  for (const x of a) need ^= x;
  let rank = 0;
  for (let i = n - 1; i >= 0 && rank < 61; i--) {
    let x = a[i] ^ b[i];
    while (x) {
      const p = high(x);
      if (!basis[p]) {
        basis[p] = x;
        owner[p] = i;
        rank++;
        break;
      }
      x ^= basis[p];
    }
  }
  const reachable = (x, start) => {
    while (x) {
      const p = high(x);
      if (owner[p] < start) return false;
      x ^= basis[p];
    }
    return true;
  };
  if (!reachable(need, 0)) return null;
  let letters = "";
  for (let i = 0; i < n; i++) {
    if (reachable(need, i + 1)) {
      letters += "A";
    } else {
      need ^= a[i] ^ b[i];
      letters += "B";
    }
  }
  let ways = 1;
  for (let i = 0; i < n - rank; i++) ways = (ways * 2) % 1000000007;
  return [ways, letters];
}

const n = Number(data[0]);
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(BigInt(data[1 + 2 * i]));
  b.push(BigInt(data[2 + 2 * i]));
}
const answer = setBells(n, a, b);
console.log(answer ? answer.join("\n") : "-1");
