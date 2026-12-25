A chemistry lab has `n` warning lamps. All of them are switched on together at second `0`. Lamp `i` then blinks at the seconds `a[i]`, `2 · a[i]`, `3 · a[i]`, and so on. The switching on at second `0` is not a blink.

Two lamps are **in step** if there is a second, not later than second `L`, at which both of them blink.

**Count the pairs of different lamps that are in step.** The pair of lamps `i` and `j` is the same as the pair `j` and `i`, so count it once. Two lamps with equal periods are still two different lamps.

Write the function `countPairs(n, L, a)` (in Python and C: `count_pairs`) that returns this number.
