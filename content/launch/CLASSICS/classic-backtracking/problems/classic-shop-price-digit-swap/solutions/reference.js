const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// price is a string of digits. Return the largest string after at most one swap.
function bestPrice(price) {
  const d = price.split("");
  let best = d.length - 1;
  let left = -1;
  let right = -1;
  for (let i = d.length - 1; i >= 0; i--) {
    if (d[i] > d[best]) {
      best = i;
    } else if (d[i] < d[best]) {
      left = i;
      right = best;
    }
  }
  if (left >= 0) [d[left], d[right]] = [d[right], d[left]];
  return d.join("");
}

console.log(bestPrice(data[0]));
