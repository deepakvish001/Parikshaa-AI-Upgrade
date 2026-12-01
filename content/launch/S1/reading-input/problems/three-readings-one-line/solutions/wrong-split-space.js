// Splits on " " only. The input has newlines, not spaces, so the whole text
// stays one piece: Number("4200\n3900\n5100\n") is NaN and the rest are undefined.
const data = require("fs").readFileSync(0, "utf8").split(" ");
const morning = Number(data[0]);
const noon = Number(data[1]);
const evening = Number(data[2]);
console.log(morning + " " + noon + " " + evening);
