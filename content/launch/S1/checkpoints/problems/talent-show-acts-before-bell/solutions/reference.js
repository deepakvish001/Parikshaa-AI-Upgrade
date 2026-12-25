const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const T = data[1];
let used = 0;
let done = 0;
while (done < n && used + data[done + 2] <= T) {
  used += data[done + 2];
  done++;
}
console.log(done);
