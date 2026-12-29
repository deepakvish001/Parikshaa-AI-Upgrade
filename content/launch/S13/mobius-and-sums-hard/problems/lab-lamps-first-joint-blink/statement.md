**Count the pairs of different lamps that are in step.** `n` lamps are switched on together at second `0`. Lamp `i` then blinks at seconds `a[i]`, `2 · a[i]`, `3 · a[i]`, and so on. Switching on is not a blink.

Two lamps are **in step** if both blink at some second not later than `L`.

The pair `i`, `j` is the same as `j`, `i`; count it once. Two lamps with equal periods are still different lamps.

Write `countPairs(n, L, a)` (in Python and C: `count_pairs`) that returns this number.
