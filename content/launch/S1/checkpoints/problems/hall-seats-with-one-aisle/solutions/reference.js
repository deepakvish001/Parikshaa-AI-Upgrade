const [r, c, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
for (let row = 0; row < r; row++) {
  let line = "";
  for (let place = 1; place <= c; place++) line += place === k ? "." : "#";
  console.log(line);
}
