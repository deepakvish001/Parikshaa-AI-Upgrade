const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fullRows(r, c, hall) {
  let total = 0;
  let first = 0;
  for (let i = 0; i < r; i++) {
    if (!hall[i].includes(".")) {
      total++;
      if (first === 0) first = i + 1;
    }
  }
  return [total, first];
}

const r = Number(data[0]);
const c = Number(data[1]);
console.log(fullRows(r, c, data.slice(2, 2 + r)).join(" "));
