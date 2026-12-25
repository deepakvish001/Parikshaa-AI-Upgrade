A training forest has `n` camps and `m` trails. Each trail joins two camps, can be walked both ways, and has a **difficulty** `w`.

A scout plans a **trek**: he starts at camp `u` and walks one or more trails to reach camp `v`. To earn a badge, **every trail must be strictly harder than the one he walked just before it**. He may pass a camp more than once.

**Count the ordered pairs `(u, v)` with `u ≠ v` for which such a trek from `u` to `v` exists.** Each pair counts once, however many treks there are.

Write the function `countTreks(n, trails)` (in Python and C: `count_treks`) that returns this number.
