const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Meera walks from position 0, Kabir from position L. Return the smallest total walk.
function fewestSteps(n, L, p) {
  const marks = Int32Array.from([0, L, ...p]).sort();
  let widest = 0;
  for (let i = 1; i < marks.length; i++) widest = Math.max(widest, marks[i] - marks[i - 1]);
  return 2 * (L - widest);
}

const [n, L] = data;
console.log(String(fewestSteps(n, L, data.slice(2, 2 + n))));
