For each of `t` questions `(n, k)`, count the different lantern ring designs, modulo `1000000007`.

- A ring has `n` lanterns, evenly spaced in a circle.
- Each lantern gets one of `k` colours, and **two neighbouring lanterns must have different colours**. A colour may be left unused.
- A ring can be turned and flipped over. Two rings are the **same design** if one can be turned or flipped to look exactly like the other.

Write the function `lanternRings(n, k)` (in Python and C: `lantern_rings`). **Return the number of designs.**
