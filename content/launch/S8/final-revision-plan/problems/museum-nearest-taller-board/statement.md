A museum hall has `n` display boards in one straight row, numbered `1` to `n` from the left. Board `i` has height `h_i`. The audio guide app wants to add a line to every board: "from here, walk to board number ...".

For a board, the line must name the board that is **strictly taller** and **closest** to it. The distance between boards `i` and `j` is `|i − j|`. If a taller board on the left and one on the right are equally close, name the **left** one. If no board anywhere is taller, the line says `-1`.

**Find the number for every board.**

Write the function `closestTaller(heights)` (in Python and C: `closest_taller`) that returns the `n` numbers.
