A jingle maker has `k` radio tapes placed in a row. Tape `i` holds a string `t_i` of lowercase letters.

To make a jingle, he goes through the tapes **from first to last**. From each tape he cuts at most one piece: a run of consecutive letters of that tape. He joins the pieces in tape order. He may skip any tape.

The jingle is only the final string. Two ways of cutting that give the same string make the same jingle.

**Count the different non-empty jingles he can make. Print the count modulo `1000000007`.**

Write the function `countJingles(tapes)` (in Python and C: `count_jingles`) that returns this count.
