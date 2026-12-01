Every winter the akhada in Kharkhoda village holds a dangal. This year `n` wrestlers have come. They stand in one row, from left to right, and wrestler `i` has strength `s_i`.

The dangal is a chain of **bouts**:

- A bout is fought by two wrestlers who stand **next to each other** in the row right now.
- The **stronger** one wins. If both are equally strong, one of them wins; it does not matter which.
- The loser leaves, and the row closes up. The winner stays in his place.
- The sarpanch pays the **winner** a prize equal to the winner's strength, in rupees.

After `n - 1` bouts only one wrestler is left. The sarpanch may choose which pair of neighbours fights next, again and again, in any order he likes.

**Print the smallest total prize money he can pay for all `n - 1` bouts.**

If there is only one wrestler, there is no bout, and the answer is `0`.

Write a function `minPrize(s)` (in Python and C: `min_prize`) that returns this total.

There can be `10^5` wrestlers, and the total can pass `2^31 - 1`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
