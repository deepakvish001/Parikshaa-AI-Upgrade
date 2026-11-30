const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// s is DD-MM-YYYY. substring(start, end) stops before end, like Java.
function reformatDate(s) {
  const day = s.substring(0, 2);
  const month = s.substring(3, 5);
  const year = s.substring(6, 10);
  return year + "/" + month + "/" + day;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(reformatDate(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
