A showroom has a round stand with `n` places and `n` saris with price ranks `1` to `n`, all different. The **jump** between two neighbouring saris is the difference of their ranks. The stand is a circle, so the last sari is also a neighbour of the first.

The owner wants the `n` jumps to add up to **exactly** `S`.

**Place all `n` saris so that the sum of the jumps is `S`**, or say that it cannot be done. Read the circle starting from sari `1`. Any correct circle is accepted.

Write the function `arrangeStand(n, s)` (in Python and C: `arrange_stand`) that returns the ranks around the circle, the first one being `1`. Return an empty list if no circle works. In C it writes into `out` and returns `1`, or returns `0`.
