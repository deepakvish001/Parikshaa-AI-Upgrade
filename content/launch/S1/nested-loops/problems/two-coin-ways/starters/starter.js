const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the money is already read
const x = Number(data[1]);   // the price of 1 kulfi is already read
const y = Number(data[2]);   // the price of 1 plate of gol gappe is already read

// yahan likho: count the ways with one loop: p kulfis from 0 while p * x <= a; the rest, a - p * x, must be a multiple of y (then q = (a - p * x) / y plates of gol gappe); print the count
