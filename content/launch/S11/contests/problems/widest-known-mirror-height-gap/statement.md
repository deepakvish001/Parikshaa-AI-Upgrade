A mirror has `n` segments of unknown height. There are `m` readings: `u v d` means segment `v` stands exactly `d` nanometres higher than segment `u` (negative `d` means lower). All readings are exact and never contradict each other.

The difference between two segments is **known** if it follows from the readings, directly or through other segments.

**Find the largest known difference in height between two segments.** If no difference between two different segments is known, the answer is `0`.

Write the function `widestGap(n, readings)` (in Python and C: `widest_gap`) that returns this number.
