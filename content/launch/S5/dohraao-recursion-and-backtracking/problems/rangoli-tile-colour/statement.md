For the school fest, the art club of Sunrise Public School paints a square floor pattern with dark tiles (`D`) and light tiles (`L`). Meera, the club captain, builds it in levels:

- the pattern of **level 0** is one dark tile;
- the pattern of **level `k`** is a square of `2^k` rows and `2^k` columns, made of four patterns of level `k − 1`: the top-left, top-right and bottom-left quarters are plain copies, and the **bottom-right quarter is a copy with every colour swapped** (`D` becomes `L` and `L` becomes `D`).

So the first levels are:

```text
level 1     level 2
D D         D D D D
D L         D L D L
            D D L L
            D L L D
```

Rows are counted from the top and columns from the left, both **from 1**.

The volunteers ask `t` questions. Each question gives a level `k`, a row `r` and a column `c`. **For each question, print the colour of the tile in row `r` and column `c` of the level-`k` pattern: `D` or `L`.**

The pattern of level 60 has more than `10^36` tiles, so it cannot be built. Write a recursive function `tileColour(k, r, c)` (in Python and C: `tile_colour`) that finds the quarter the tile is in and asks the smaller pattern.

`r` and `c` can be as large as `2^60`, so use 64-bit numbers for them (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
