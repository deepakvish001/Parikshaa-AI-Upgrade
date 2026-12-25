const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// thalis[i] is the array of dish counts of type i. Return the number of plates modulo 1000000007.
function countPlates(thalis) {
  const mod = 1000000007;
  let total = 0;
  for (const sections of thalis) {
    let plates = 1;
    for (const c of sections) plates = (plates * c) % mod;
    total = (total + plates) % mod;
  }
  return total;
}

const thalis = [];
let pos = 1;
for (let i = 0; i < data[0]; i++) {
  const m = data[pos];
  thalis.push(data.slice(pos + 1, pos + 1 + m));
  pos += 1 + m;
}
console.log(String(countPlates(thalis)));
