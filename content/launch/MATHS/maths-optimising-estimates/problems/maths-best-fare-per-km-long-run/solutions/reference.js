const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRate(L, fare, km) {
  const n = fare.length;
  let top = 0;
  let bottom = 1;
  for (let i = 0; i + L <= n; i++) {
    let money = 0;
    let road = 0;
    for (let j = i; j < n && j < i + 2 * L - 1; j++) {
      money += fare[j];
      road += km[j];
      // both products stay below 2^53
      if (j - i + 1 >= L && money * bottom > top * road) {
        top = money;
        bottom = road;
      }
    }
  }
  let a = top;
  let b = bottom;
  while (b !== 0) [a, b] = [b, a % b];
  return [top / a, bottom / a];
}

const n = data[0];
console.log(bestRate(data[1], data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
