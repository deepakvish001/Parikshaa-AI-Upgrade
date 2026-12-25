const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bytes holds values 0..255. Return the number of characters, or -1.
function countCharacters(bytes) {
  let need = 0;
  let chars = 0;
  for (const b of bytes) {
    if (need > 0) {
      if (b >> 6 !== 2) return -1;
      need--;
    } else {
      if (b >> 7 === 0) need = 0;
      else if (b >> 5 === 6) need = 1;
      else if (b >> 4 === 14) need = 2;
      else if (b >> 3 === 30) need = 3;
      else return -1;
      chars++;
    }
  }
  return need === 0 ? chars : -1;
}

console.log(countCharacters(data.slice(1, data[0] + 1)));
