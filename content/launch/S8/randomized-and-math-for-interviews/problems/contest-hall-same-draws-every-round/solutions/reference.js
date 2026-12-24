const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// draws[0] is d_n, ... rounds is a BigInt. Return the contestants of seats 1..n.
function seatingAfter(n, draws, rounds) {
  const ans = new Array(n + 1).fill(0);
  const come = [];
  for (let s = 0; s <= n; s++) come.push(s);
  for (let i = n; i >= 2; i--) {
    const j = draws[n - i];
    const held = come[i];
    come[i] = come[j];
    come[j] = held;
  }
  for (let start = 1; start <= n; start++) {
    if (ans[start]) continue;
    const cycle = [start];
    while (come[cycle[cycle.length - 1]] !== start) cycle.push(come[cycle[cycle.length - 1]]);
    const length = cycle.length;
    const shift = Number(rounds % BigInt(length));
    for (let k = 0; k < length; k++) ans[cycle[k]] = cycle[(k + shift) % length];
  }
  return ans.slice(1);
}

const n = Number(data[0]);
console.log(seatingAfter(n, data.slice(2).map(Number), BigInt(data[1])).join(" "));
