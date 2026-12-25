const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const prod = [1];

// Note one throw with x points.
function add(x) {
  if (x === 0) prod.length = 1;
  else prod.push(prod[prod.length - 1] * x);
}

// Return the product of the last k points.
function lastProduct(k) {
  if (k >= prod.length) return 0;
  return prod[prod.length - 1] / prod[prod.length - 1 - k];
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const v = Number(data[2 + 2 * i]);
  if (data[1 + 2 * i] === "+") add(v);
  else out.push(lastProduct(v));
}
console.log(out.join("\n"));
