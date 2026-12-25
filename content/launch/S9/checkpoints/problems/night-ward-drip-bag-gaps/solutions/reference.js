const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A bag holds v ml, gives r ml a minute, the nurse looks every c minutes. Return the dry minutes in the first T.
function dryMinutes(v, r, c, T) {
  const lasts = Math.floor((v + r - 1) / r);
  const roundLength = Math.floor((lasts + c - 1) / c) * c;
  const rest = T % roundLength;
  const whole = (T - rest) / roundLength;
  return whole * (roundLength - lasts) + Math.max(0, rest - lasts);
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(dryMinutes(data[1 + 4 * i], data[2 + 4 * i], data[3 + 4 * i], data[4 + 4 * i]));
}
console.log(out.join("\n"));
