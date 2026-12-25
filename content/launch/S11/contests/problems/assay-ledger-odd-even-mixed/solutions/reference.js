const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// groups[i] is a string of n characters. Return [struck, status].
function readLedger(n, groups, parity) {
  const row = new Array(n).fill(0n);
  const value = new Array(n).fill(0);
  let struck = 0;
  for (let k = 0; k < groups.length; k++) {
    let mask = BigInt("0b" + groups[k]);
    let p = parity[k];
    for (let high = n - 1; high >= 0 && mask !== 0n; high--) {
      if (((mask >> BigInt(high)) & 1n) === 0n) continue;
      if (row[high] === 0n) {
        row[high] = mask;
        value[high] = p;
        break;
      }
      mask ^= row[high];
      p ^= value[high];
    }
    if (mask === 0n && p === 1) struck++;
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (((row[i] >> BigInt(j)) & 1n) === 1n && row[j] !== 0n) {
        row[i] ^= row[j];
        value[i] ^= value[j];
      }
    }
  }
  let status = "";
  for (let j = n - 1; j >= 0; j--) {
    if (row[j] === 1n << BigInt(j)) status += value[j] ? "M" : "P";
    else status += "?";
  }
  return [struck, status];
}

const n = Number(data[0]), m = Number(data[1]);
const groups = [], parity = [];
for (let i = 0; i < m; i++) {
  groups.push(data[2 + 2 * i]);
  parity.push(Number(data[3 + 2 * i]));
}
const answer = readLedger(n, groups, parity);
console.log(answer[0]);
console.log(answer[1]);
