A toy maker in Pune makes a round board with `n` squares in a circle. The squares are numbered `1` to `n`, and square `n` is next to square `1`. Some squares hold a piece. All pieces look the same, and a square holds at most one piece.

In one **slide** you take one piece and move it exactly two squares in one direction, clockwise or the other way. Both squares, the one it passes and the one where it stops, must be empty.

The string `s` shows the board now and the string `t` shows the board you want: letter `i` is `1` if square `i` holds a piece, and `0` if it is empty.

**Find the fewest slides that turn the board `s` into the board `t`**, or `-1` if it is impossible. The board itself is never turned: square `1` stays square `1`. It does not matter which piece ends on which square.

Write the function `fewestSlides(s, t)` (in Python and C: `fewest_slides`) that returns this number for one board.
