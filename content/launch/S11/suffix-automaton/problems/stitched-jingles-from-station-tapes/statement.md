There are `k` tapes in a row, and tape `i` holds a string `t_i` of lowercase letters. Go through the tapes **from first to last**; from each tape cut at most one piece (consecutive letters), and join the pieces in tape order. Any tape may be skipped.

**Count the different non-empty jingles that can be made, modulo `1000000007`.** A jingle is only the final string: two ways of cutting that give the same string make the same jingle.

Write the function `countJingles(tapes)` (in Python and C: `count_jingles`) that returns this count.
