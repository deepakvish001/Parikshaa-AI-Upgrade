**Hollow square.** For n = 4 every row is 4 characters wide, but a character is a star only on the **border**:

```text
****
*  *
*  *
****
```

Go through every cell (i, j) and ask one question: is it on the border? The cell is on the border if it is in the first row, the last row, the first column **or** the last column:

`i == 1 || i == n || j == 1 || j == n`

If yes, print `"*"`; if no, print `" "`. That is Example 4. The spaces inside are not trailing spaces, because every row ends with a star in column n. Use `||` here, not `&&`: with `&&`, a cell would need to be in the first row **and** the last row at once, so almost nothing would print.

**Diamond.** A diamond is a pyramid with an upside-down pyramid under it. For n = 3:

```text
  *
 ***
*****
 ***
  *
```

Write two outer loops, one after the other. The first runs i from 1 to n, exactly like the pyramid. The second runs i from n − 1 down to 1 with the **same** formulas: n − i spaces and 2i − 1 stars. The middle row is printed once, so the diamond has 2n − 1 rows.

The border test works for other hollow shapes too. A hollow pyramid prints a star only at the first and the last star place of each row, and the full last row.
