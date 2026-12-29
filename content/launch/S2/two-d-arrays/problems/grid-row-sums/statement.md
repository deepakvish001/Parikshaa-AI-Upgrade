You get a grid with `n` rows and `m` columns. Row `r` is one stall, column `c` is one hour, and `g[r][c]` is the profit of stall `r` in hour `c`. A loss is negative. **How much did each stall make in the whole day?** That is the sum of each row.

Write the function `rowSums(g)`. It gets the grid `g` and returns an array of `n` numbers: box `r` holds the sum of row `r`. The program around it reads the input and prints the numbers your function returns, one per line.

A row can add up to 0, or to a negative number. Print it as it is.
