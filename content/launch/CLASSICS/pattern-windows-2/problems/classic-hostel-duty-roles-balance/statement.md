Find the shortest block to rewrite so that each of four letters appears equally often. The string `roster` uses `B`, `P`, `S` and `F`, and its length is a multiple of 4.

The roster is **fair** when each of the four letters appears exactly `length / 4` times.

You may pick **one unbroken block** of slots and rewrite every letter in it with any of these letters. Slots outside the block stay as they are.

**Find the length of the shortest block that can make the roster fair.** If the roster is already fair, the answer is `0`.

Write the function `shortestRewrite(roster)` (in Python and C: `shortest_rewrite`) that returns this length.
