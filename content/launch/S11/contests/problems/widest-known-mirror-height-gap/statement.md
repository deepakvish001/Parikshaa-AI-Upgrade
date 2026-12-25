The primary mirror of a space telescope is made of `n` small segments. Before alignment nobody knows the true height of any segment. A laser gauge has taken `m` readings. A reading `u v d` means: segment `v` stands exactly `d` nanometres higher than segment `u` (a negative `d` means it stands lower). All readings are exact and never contradict each other.

The difference between two segments is **known** if it follows from the readings, directly or through other segments.

**Find the largest known difference in height between two segments.** If no difference between two different segments is known, the answer is `0`.

Write the function `widestGap(n, readings)` (in Python and C: `widest_gap`) that returns this number.
