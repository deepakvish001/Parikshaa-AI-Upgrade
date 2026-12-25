const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function squares(x) {
  return (x * (x + 1) * (2 * x + 1)) / 6;
}

// Return [layers, left]: complete layers from side a, and ladoos left.
function ladooLayers(total, a) {
  const before = squares(a - 1);
  let low = 0, high = 200000;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (squares(a - 1 + mid) - before <= total) low = mid;
    else high = mid - 1;
  }
  return [low, total - (squares(a - 1 + low) - before)];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(ladooLayers(data[1 + 2 * i], data[2 + 2 * i]).join(" "));
}
console.log(out.join("\n"));
