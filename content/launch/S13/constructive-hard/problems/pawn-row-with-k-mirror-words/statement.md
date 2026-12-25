A chess club in Madurai decorates its wall with a row of `n` pawns. The club has a full set, so exactly half of them must be white (`0`) and half black (`1`). The row is written as a string of `0` and `1`, and `n` is even.

A **mirror word** of the row is a non-empty string that reads the same from both sides and appears somewhere in the row as neighbouring pawns. Equal strings count once, however often they appear. For example, `0110` has the mirror words `0`, `1`, `11` and `0110`, so it has 4.

**For each order, find a row of `n` pawns with exactly `n / 2` zeros, exactly `n / 2` ones and exactly `k` different mirror words, or say that there is none.** If there are several rows, print any one of them.

Write the function `pawnRow(n, k)` (in Python and C: `pawn_row`) that returns the row, or `-1` as a string.
