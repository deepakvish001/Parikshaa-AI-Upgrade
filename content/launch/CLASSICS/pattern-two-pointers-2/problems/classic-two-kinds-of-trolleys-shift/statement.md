Decide whether the row `before` can be turned into the row `after` by sliding pieces. The track is a row of spots. Each spot is empty (`_`), or holds an `L` trolley or an `R` trolley.

In one move you push one trolley by one spot into an empty spot. An `L` trolley can only be pushed **left**. An `R` trolley can only be pushed **right**. Trolleys cannot jump over each other or leave the track.

Both rows have the same length. **Decide whether some number of moves (possibly zero) turns `before` into `after`.**

Write the function `canShift(before, after)` (in Python and C: `can_shift`) that returns true or false.
