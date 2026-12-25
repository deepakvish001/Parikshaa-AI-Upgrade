const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function scaleReport(readings) {
  // TODO: your code here
  return [0, 0, 0];
}

const n = Number(data[0]);
const readings = data.slice(1, n + 1).map(Number);
console.log(scaleReport(readings).join(" "));
