const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the square of the j-th hole for every j in js.
function holePositions(w, k, p, js) {
  const holes = p.slice().sort((a, b) => a - b);
  const m = holes.length;
  return js.map((j) => {
    const at = (j - 1) % m;
    const piece = (j - 1 - at) / m;
    return piece % 2 === 0 ? piece * w + holes[at] : piece * w + w + 1 - holes[m - 1 - at];
  });
}

const w = data[0];
const k = data[1];
const m = data[2];
console.log(holePositions(w, k, data.slice(4, 4 + m), data.slice(4 + m)).join("\n"));
