A lander is `n` metres above the Moon. It comes down with short engine burns, and each burn lowers it by exactly `1`, `2` or `3` metres. The engine cannot fire the same size twice in a row: two burns next to each other must have **different** sizes.

**Count the burn sequences that lower the lander by exactly `n` metres.** Two sequences are different if they differ at any position. Print the count modulo `1000000007`.

Write the function `countDescents(n)` (in Python and C: `count_descents`) that returns this count.
