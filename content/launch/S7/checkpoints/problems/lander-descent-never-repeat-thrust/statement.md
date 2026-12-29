Count the burn sequences that lower a lander by exactly `n` metres, modulo `1000000007`.

- Each burn lowers it by exactly `1`, `2` or `3` metres.
- Two burns next to each other must have **different** sizes.
- Two sequences are different if they differ at any position.

**Return the count modulo `1000000007`.**

Write the function `countDescents(n)` (in Python and C: `count_descents`) that returns this count.
