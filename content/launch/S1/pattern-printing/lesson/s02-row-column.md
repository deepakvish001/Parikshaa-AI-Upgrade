Use the same four steps for every pattern:

1. **Draw** the pattern for a small n, say n = 4, as a grid on paper. Number the rows 1 to n from the top.
2. **Count** what each row has, from left to right: spaces first, then stars or numbers.
3. **Write each count as a formula** of the row number i. Test the formula on the first and the last row.
4. **Code it:** an outer loop over rows, one inner loop for each part of the row, then a newline.

Take the right triangle for n = 4:

```text
*
**
***
****
```

| row i | stars | formula |
|---|---|---|
| 1 | 1 | i |
| 2 | 2 | i |
| 3 | 3 | i |
| 4 | 4 | i |

Row i has i stars, so the inner loop runs `j <= i`. That is Example 1.

The outer loop answers "which row?". The inner loop answers "how many in this row?". The newline goes **after** the inner loop, once per row. If you put it inside the inner loop, every star lands on its own line.
