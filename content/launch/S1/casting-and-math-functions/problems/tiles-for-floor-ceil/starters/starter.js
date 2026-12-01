const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const W = Number(data[0]);   // the floor sizes and the tile side are already read
const H = Number(data[1]);
const s = Number(data[2]);

// yahan likho: count the tiles along W and along H (rounded up), multiply them, and print the total
