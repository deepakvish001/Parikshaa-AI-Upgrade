const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [x1, y1, x2, y2] = data.slice(0, 4).map(Number);   // the plot is already read
const px = Number(data[4]), py = Number(data[5]);         // the tube well is already read

// yahan likho: print INSIDE, BORDER or OUTSIDE for the point (px, py)
