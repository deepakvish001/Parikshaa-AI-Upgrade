const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function capsPresses(word) {
  let on = 0;
  let presses = 0;
  for (const c of word) {
    const need = c >= "A" && c <= "Z" ? 1 : 0;
    if (need !== on) {
      presses++;
      on = need;
    }
  }
  return presses;
}

console.log(capsPresses(data[0]));
