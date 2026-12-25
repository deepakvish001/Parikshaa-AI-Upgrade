The hostel team waits in one line for net practice. The line is a string `line`: `0` is a left-hand batter and `1` is a right-hand batter.

The coach wants the hands to **alternate**: no two neighbours in the line are alike. He may do two things, in any order and any number of times:

- Send the player at the front to the back of the line. This is free.
- Replace one player with a substitute of the other hand. This costs `1`.

**Find the smallest total cost to make the line alternate.** The first and the last player are not neighbours.

Write the function `minSwaps(line)` (in Python and C: `min_swaps`) that returns this cost.
