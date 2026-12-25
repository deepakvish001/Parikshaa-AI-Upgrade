A sorting machine in a post office has three bins, `A`, `B` and `C`. One **move** takes one letter from each of two bins and puts both letters into the third bin. A move is possible only if both bins it takes from have a letter. The move is named after the bin that **receives** the letters.

The bins hold `a`, `b`, `c` letters now. The postmaster wants them to hold exactly `x`, `y`, `z` letters.

**Print a list of moves that does this, or print `-1` if no list of moves can.** The list need not be the shortest, but it may not be longer than 300000 moves.

Write the function `binMoves(a, b, c, x, y, z)` (in Python and C: `bin_moves`) that returns the moves as a string over `A`, `B`, `C`, or `-1`.
