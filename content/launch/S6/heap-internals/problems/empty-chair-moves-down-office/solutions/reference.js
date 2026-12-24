const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// years[0] is desk 1, who retires. Change the array and return the empty desk number.
function fillChairs(years) {
  const n = years.length;
  let i = 0;
  while (2 * i + 1 < n) {
    let c = 2 * i + 1;
    if (c + 1 < n && years[c + 1] > years[c]) c++;
    years[i] = years[c];
    i = c;
  }
  years[i] = 0;
  return i + 1;
}

const years = data.slice(1);
console.log(fillChairs(years));
console.log(years.join(" "));
