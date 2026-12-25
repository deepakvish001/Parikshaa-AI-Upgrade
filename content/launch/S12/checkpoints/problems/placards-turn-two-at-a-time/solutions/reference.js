const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function minSteps(n, now, want) {
  let balance = 0;
  let steps = 0;
  for (let i = 0; i < n; i++) {
    const have = (now[i] === "G" ? 1 : 0) ^ (i & 1);
    const need = (want[i] === "G" ? 1 : 0) ^ (i & 1);
    balance += have - need;
    steps += Math.abs(balance);
  }
  return balance === 0 ? steps : -1;
}

console.log(String(minSteps(Number(data[0]), data[1], data[2])));
