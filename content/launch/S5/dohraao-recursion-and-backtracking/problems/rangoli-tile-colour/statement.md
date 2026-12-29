Find the colour of one tile in a square pattern built level by level.

- **Level 0** is one dark tile (`D`).
- **Level `k`** is a `2^k × 2^k` square of four level `k − 1` patterns: top-left, top-right and bottom-left are copies, and the **bottom-right is a copy with colours swapped** (`D` ↔ `L`).

```text
level 1     level 2
D D         D D D D
D L         D L D L
            D D L L
            D L L D
```

Rows count from the top and columns from the left, both **from 1**.

There are `t` questions, each `k`, `r`, `c`. **Print `D` or `L` for the tile in row `r`, column `c` of level `k`.**

Level 60 has more than `10^36` tiles, so it cannot be built. Write recursive `tileColour(k, r, c)` (in Python and C: `tile_colour`) that finds the quarter and asks the smaller pattern.

`r` and `c` can be `2^60`: use 64-bit numbers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
