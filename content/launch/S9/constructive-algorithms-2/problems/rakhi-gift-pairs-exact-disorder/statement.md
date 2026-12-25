On Holi, `n` friends stand in a line. Friend `i` holds gift box number `i`. Now **exactly `m` pairs** of friends swap their boxes. Every friend takes part in at most one swap, so `n - 2m` friends keep their own box.

Read the box numbers from the front of the line. The **muddle** is the number of pairs of places `i < j` where the box at place `i` has a larger number than the box at place `j`.

**Choose the `m` swaps so that the muddle is exactly `k`, or say that it cannot be done.** Any valid choice is accepted.

Write the function `swapGifts(n, m, k)` (in Python and C: `swap_gifts`). It returns the box numbers from the front of the line, or an empty list if there is no answer.
