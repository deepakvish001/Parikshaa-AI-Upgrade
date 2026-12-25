const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the 1-based starts where all codes appear joined in some order.
function joinedStarts(strip, code) {
  const need = new Map();
  for (const w of code) need.set(w, (need.get(w) || 0) + 1);
  const k = code.length;
  const L = code[0].length;
  const found = [];
  for (let offset = 0; offset < L; offset++) {
    let have = new Map();
    let left = offset;
    let inside = 0;
    for (let i = offset; i + L <= strip.length; i += L) {
      const w = strip.slice(i, i + L);
      if (!need.has(w)) {
        have = new Map();
        inside = 0;
        left = i + L;
      } else {
        have.set(w, (have.get(w) || 0) + 1);
        inside++;
        while (have.get(w) > need.get(w)) {
          const old = strip.slice(left, left + L);
          have.set(old, have.get(old) - 1);
          left += L;
          inside--;
        }
        if (inside === k) found.push(left + 1);
      }
    }
  }
  return found.sort((a, b) => a - b);
}

const found = joinedStarts(data[0], data.slice(3));
console.log(found.length);
if (found.length) console.log(found.join(" "));
