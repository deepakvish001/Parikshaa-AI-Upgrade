There are three bins, `A`, `B` and `C`. One **move** takes one letter from each of two bins and puts both into the third bin; both bins it takes from must have a letter. The move is named after the bin that **receives** the letters.

The bins hold `a`, `b`, `c` letters now, and you want exactly `x`, `y`, `z`.

**Print a list of moves that does this, or `-1` if no list can.** It need not be the shortest, but it may not be longer than 300000 moves.

Write the function `binMoves(a, b, c, x, y, z)` (in Python and C: `bin_moves`) that returns the moves as a string over `A`, `B`, `C`, or `-1`.
