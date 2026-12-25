const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function scaleReport(readings) {
  let broken = 0, minus = 0, changes = 0;
  for (let i = 0; i < readings.length; i++) {
    const x = readings[i];
    if (Number.isNaN(x)) broken++;
    if (Object.is(x, -0)) minus++;
    if (i > 0 && String(x) !== String(readings[i - 1])) changes++;
  }
  return [broken, minus, changes];
}

const n = Number(data[0]);
const readings = data.slice(1, n + 1).map(Number);
console.log(scaleReport(readings).join(" "));
