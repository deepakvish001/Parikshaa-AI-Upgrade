const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// board has 6 numbers, row by row; 0 is the empty slot. Return the fewest slides, or -1.
function fewestSlides(board) {
  const start = board.join("");
  const near = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
  const slides = new Map([[start, 0]]);
  const order = [start];
  for (let head = 0; head < order.length; head++) {
    const tray = order[head];
    if (tray === "123450") return slides.get(tray);
    const z = tray.indexOf("0");
    for (const y of near[z]) {
      const cells = tray.split("");
      cells[z] = cells[y];
      cells[y] = "0";
      const after = cells.join("");
      if (!slides.has(after)) {
        slides.set(after, slides.get(tray) + 1);
        order.push(after);
      }
    }
  }
  return -1;
}

console.log(fewestSlides(data.slice(0, 6)));
