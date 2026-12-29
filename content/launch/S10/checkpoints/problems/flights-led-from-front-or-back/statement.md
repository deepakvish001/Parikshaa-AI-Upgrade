Count the ways to cut a line of cadets into groups that are all allowed.

- There are `n` cadets in a fixed order. Cadet `i` has `a[i]` flying hours.
- A **flight** is a group of neighbouring cadets; every cadet is in exactly one.
- A flight is **allowed** only if its **first or last** cadet has at least as many hours as every other cadet in it. A flight of one is always allowed.

**Count the cuttings in which every flight is allowed**, modulo `10^9 + 7`. Two differ if some cut is in one and not the other.

Write the function `countSplits(a)` (in Python and C: `count_splits`) that returns it.
