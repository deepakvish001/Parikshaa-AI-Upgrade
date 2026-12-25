The cargo shed at the airport counts parcels on an old counter with number wheels. When the crew adds `K` parcels to a reading `x`, the wheels turn and show `x + K`. Every time a wheel passes from `9` to `0` and pushes the wheel on its left, the counter makes one **clunk**. A wheel that gets a push can roll over too and push again. That is one more clunk.

In other words, the number of clunks is the number of carries when you add `x` and `K` by hand. The counter has as many wheels as needed, and unused wheels show `0`.

**For each question `L R K c`, count the readings `x` with `L ≤ x ≤ R` for which adding `K` makes exactly `c` clunks.**

Write the function `countReadings(L, R, K, c)` (in Python and C: `count_readings`) that returns this count.
