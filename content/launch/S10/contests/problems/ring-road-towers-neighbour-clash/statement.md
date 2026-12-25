There are `n` phone towers along a ring road, numbered `1` to `n` in order. Tower `i` uses channel `c[i]`. Tower `i` is next to tower `i+1`, and **tower `n` is next to tower `1`**.

Two neighbouring towers on the same channel disturb each other. A crew can visit a tower and set it to **any channel number it likes**, even one that no tower uses now.

**Find the smallest number of towers the crew must visit so that no two neighbouring towers are on the same channel.**

Write the function `minRetunes(c)` (in Python and C: `min_retunes`) that returns this number.
