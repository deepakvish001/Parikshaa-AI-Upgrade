For Dussehra, `n` rockets stand in a row, and rocket `i` has the colour code `a[i]`. The rockets are fired **in this order** in three shows. Every show takes a block of neighbouring rockets: the first show gets at least 1 rocket, the **middle show at least `k` rockets**, and the last show at least 1. Every rocket is used.

The colour of a show is the bitwise XOR of the codes of its rockets. The organiser wants **all three shows to have the same colour**.

**Count the ways to cut the row into such three shows.** Two ways are different if at least one rocket goes to a different show. If there is no way, the count is 0.

Write the function `countShows(n, k, a)` (in Python and C: `count_shows`) that returns the count. It can be larger than 32 bits.
