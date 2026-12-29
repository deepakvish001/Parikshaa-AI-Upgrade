Count the ordered camp pairs joined by a walk whose trails keep getting harder.

- There are `n` camps and `m` trails. Each trail joins two camps, can be walked both ways and has difficulty `w`.
- A **trek** starts at camp `u` and walks one or more trails to camp `v`.
- **Every trail must be strictly harder than the one just before it.** A camp may be passed more than once.

**Count the ordered pairs `(u, v)` with `u ≠ v` for which such a trek from `u` to `v` exists.** Each pair counts once.

Write the function `countTreks(n, trails)` (in Python and C: `count_treks`) that returns this number.
