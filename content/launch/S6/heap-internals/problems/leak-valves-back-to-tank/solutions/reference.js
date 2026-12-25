const k = Number(require("fs").readFileSync(0, "utf8").trim());

// Return the points from k back to the tank (point 1).
function valvePath(k) {
  const path = [];
  while (k >= 1) {
    path.push(k);
    k = Math.floor(k / 2);
  }
  return path;
}

console.log(valvePath(k).join(" "));
