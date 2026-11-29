const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];   // the letter on the tile is already read (a string of length 1)

// yahan likho: if c is "a" or "e" or "i" or "o" or "u", print VOWEL; else print CONSONANT
