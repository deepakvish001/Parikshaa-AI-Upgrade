Change as few tower channels as possible so that no two neighbours match.

- `n` towers stand on a ring road, numbered `1` to `n`. Tower `i` uses channel `c[i]`.
- Tower `i` is next to tower `i+1`, and **tower `n` is next to tower `1`**.
- A crew can set a tower to **any channel number**, even one no tower uses now.

**Find the smallest number of towers to change so that no two neighbouring towers are on the same channel.**

Write the function `minRetunes(c)` (in Python and C: `min_retunes`) that returns this number.
