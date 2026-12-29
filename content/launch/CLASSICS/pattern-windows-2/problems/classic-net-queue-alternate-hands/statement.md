Make a string of `0` and `1` alternate, with free rotations and as few changes as possible. The string `line` uses `0` for a left-hand batter and `1` for a right-hand batter.

No two neighbours in the line may be alike. You may, in any order and any number of times:

- Send the player at the front to the back of the line. This is free.
- Replace one player with a substitute of the other hand. This costs `1`.

**Find the smallest total cost to make the line alternate.** The first and the last player are not neighbours.

Write the function `minSwaps(line)` (in Python and C: `min_swaps`) that returns this cost.
