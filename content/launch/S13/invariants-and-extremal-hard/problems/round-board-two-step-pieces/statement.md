**Find the fewest slides that turn board `s` into board `t`, or `-1` if impossible.** `n` squares stand in a circle, numbered `1` to `n`, so square `n` is next to square `1`. A square holds at most one piece, and all pieces look the same.

One **slide** moves one piece exactly two squares, clockwise or the other way. Both the square it passes and the square where it stops must be empty.

Letter `i` of `s` or `t` is `1` if square `i` holds a piece and `0` if empty. The board is never turned: square `1` stays square `1`. It does not matter which piece ends where.

Write `fewestSlides(s, t)` (in Python and C: `fewest_slides`) that returns this number for one board.
