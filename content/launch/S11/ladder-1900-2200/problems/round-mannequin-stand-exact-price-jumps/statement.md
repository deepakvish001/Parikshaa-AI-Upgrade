**Place `n` saris with price ranks `1` to `n` on a round stand so that the sum of the jumps is exactly `S`**, or say that it cannot be done.

- The stand has `n` places and all ranks are different.
- The **jump** between two neighbouring saris is the difference of their ranks.
- The stand is a circle, so the last sari is also a neighbour of the first. There are `n` jumps in all.
- Read the circle starting from sari `1`. Any correct circle is accepted.

Write the function `arrangeStand(n, s)` (in Python and C: `arrange_stand`) that returns the ranks around the circle, the first one being `1`. Return an empty list if no circle works. In C it writes into `out` and returns `1`, or returns `0`.
