const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function value(d, place) {
  if (place % 3 === 0) {
    const t = d * 3;
    return Math.floor(t / 10) + (t % 10);
  }
  return d;
}

// Return [smallest digit that works, how many digits work], or [-1, 0].
function fitDigit(code) {
  const n = code.length;
  let hole = 0;
  let total = 0;
  for (let place = 1; place <= n; place++) {
    const ch = code[n - place];
    if (ch === "?") hole = place;
    else total += value(Number(ch), place);
  }
  const good = [];
  for (let d = 0; d < 10; d++) {
    if ((total + value(d, hole)) % 10 === 0) good.push(d);
  }
  return good.length ? [good[0], good.length] : [-1, 0];
}

console.log(fitDigit(data[0]).join(" "));
