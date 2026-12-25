const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a walk of n minutes with effort s as a string of U and D, or "NO".
function stairWalk(n, s) {
  const m = Math.floor(n / 2);
  if (n % 2 === 1 || s < m || s > m * m || (s - m) % 2 === 1) return "NO";
  let extra = (s - m) / 2;
  const walk = new Array(n).fill("D");
  for (let k = 0; k < m; k++) {
    const early = Math.min(k, extra);
    extra -= early;
    walk[2 * k - early] = "U";
  }
  return walk.join("");
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(stairWalk(data[1 + 2 * i], data[2 + 2 * i]));
console.log(out.join("\n"));
