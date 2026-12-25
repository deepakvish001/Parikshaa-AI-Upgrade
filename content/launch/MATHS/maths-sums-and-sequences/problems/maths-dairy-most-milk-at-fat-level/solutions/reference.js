const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the most whole litres whose weighted average fat is at least t.
function mostMilk(t, litres, fat) {
  const byFat = new Array(101).fill(0);
  for (let i = 0; i < fat.length; i++) byFat[fat[i]] += litres[i];
  let spare = 0;
  let total = 0;
  for (let f = 100; f >= 0; f--) {
    const change = byFat[f] * (f - t);
    if (spare + change >= 0) {
      spare += change;
      total += byFat[f];
    } else {
      total += Math.floor(spare / (t - f));
      break;
    }
  }
  return total;
}

const n = data[0];
const litres = new Array(n);
const fat = new Array(n);
for (let i = 0; i < n; i++) {
  litres[i] = data[2 + 2 * i];
  fat[i] = data[3 + 2 * i];
}
console.log(String(mostMilk(data[1], litres, fat)));
