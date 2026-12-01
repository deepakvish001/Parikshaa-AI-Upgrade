Let us run the spiral by hand. A post office clerk in Shimla tears stamps off a 3 × 4 sheet, outer ring first, clockwise. The stamps are numbered 1 to 12 row by row:

```text
 1  2  3  4
 5  6  7  8
 9 10 11 12
```

Each row shows a side and the boundaries just after it.

| step | side | takes | top | bottom | left | right |
|---|---|---|---|---|---|---|
| 0 | start | - | 0 | 2 | 0 | 3 |
| 1 | top row 0 | 1 2 3 4 | 1 | 2 | 0 | 3 |
| 2 | right col 3 | 8 12 | 1 | 2 | 0 | 2 |
| 3 | bottom row 2 | 11 10 9 | 1 | 1 | 0 | 2 |
| 4 | left col 0 | 5 | 1 | 1 | 1 | 2 |
| 5 | top row 1 | 6 7 | 2 | 1 | 1 | 2 |
| 6 | right col 2 | none | 2 | 1 | 1 | 1 |
| 7 | bottom row | skip | 2 | 1 | 1 | 1 |
| 8 | left col 1 | none | 2 | 1 | 2 | 1 |

Step 6 takes nothing: rows `2` to `1` is an empty range.

Step 7 is the stop check at work: `top = 2 > bottom = 1`, so no row is left. Without the check, the loop would walk row 1 again, and stamp 6 would come out twice.

After step 8, `left = 2 > right = 1`, and the `while` loop ends. The output has 12 numbers, each stamp once.

In the player, the path shows the stamps taken so far. Before you press play, cover the boundary columns and fill them in yourself.
