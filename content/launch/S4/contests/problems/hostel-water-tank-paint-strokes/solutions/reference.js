const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[i] is the number of coats panel i needs. Return the fewest strokes.
function minStrokes(n, h) {
  let rises = 0;
  let top = 0;
  for (let i = 0; i < n; i++) {
    rises += Math.max(0, h[i] - h[(i + n - 1) % n]);
    top = Math.max(top, h[i]);
  }
  return Math.max(rises, top);
}

console.log(minStrokes(data[0], data.slice(1, data[0] + 1)));
