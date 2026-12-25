At the yard of Sonpur station, hand trolleys stand on one straight track. The track is a row of spots. Each spot is empty (`_`), or holds an `L` trolley or an `R` trolley.

In one move a worker pushes one trolley by one spot into an empty spot. An `L` trolley can only be pushed **left**. An `R` trolley can only be pushed **right**. Trolleys cannot jump over each other or leave the track.

You get the row in the morning, `before`, and the row the station master wants, `after`. Both have the same length. **Decide whether some number of moves (possibly zero) turns `before` into `after`.**

Write the function `canShift(before, after)` (in Python and C: `can_shift`) that returns true or false.
