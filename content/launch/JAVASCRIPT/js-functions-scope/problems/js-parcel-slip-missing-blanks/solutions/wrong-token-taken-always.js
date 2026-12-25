const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [firstRate, q] = lines[0].split(" ").map(Number);
let board = firstRate;
let taken = 0;
function officeRate() {
  return board;
}
function nextToken() {
  taken += 1;
  return 100 + taken;
}

function makeParcel(weight, rate = officeRate(), fee = weight * rate, token) {
  const fresh = nextToken();
  if (token === undefined) token = fresh;
  return { weight, rate, fee, token };
}

const out = [];
for (let i = 1; i <= q; i++) {
  const parts = lines[i].trim().split(" ");
  if (parts[0] === "board") {
    board = Number(parts[1]);
    continue;
  }
  const args = parts.slice(1).map((s) => (s === "-" ? undefined : Number(s)));
  const p = makeParcel(...args);
  out.push(`${p.weight} ${p.rate} ${p.fee} ${p.token}`);
}
out.push(`tokens ${taken}`);
console.log(out.join("\n"));
