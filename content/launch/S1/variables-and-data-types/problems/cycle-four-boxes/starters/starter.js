const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let shelf1 = Number(data[0]);   // the 4 shelves are already read
let shelf2 = Number(data[1]);
let shelf3 = Number(data[2]);
let shelf4 = Number(data[3]);

// yahan likho: move every parcel one shelf to the right (shelf4 goes to shelf1) using one temp, then print the 4 shelves
