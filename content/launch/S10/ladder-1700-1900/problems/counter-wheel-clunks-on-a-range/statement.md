Count the numbers `x` in a range for which adding `K` makes exactly `c` carries.

A counter has number wheels. Adding `K` to a reading `x` turns them to show `x + K`. Every time a wheel passes from `9` to `0` and pushes the wheel on its left, that is one **clunk**. A pushed wheel can roll over and push again, which is one more clunk.

So the number of clunks is the number of carries when you add `x` and `K` by hand. The counter has as many wheels as needed, and unused wheels show `0`.

**For each question `L R K c`, count the readings `x` with `L ≤ x ≤ R` for which adding `K` makes exactly `c` clunks.**

Write the function `countReadings(L, R, K, c)` (in Python and C: `count_readings`).
