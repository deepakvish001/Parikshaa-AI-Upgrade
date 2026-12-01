At the Pushkar mela, Kabir's family runs `n` food stalls. Every hour, each stall writes down its **profit** for that hour. A bad hour is a **loss**, and a loss is written as a negative number.

At night the notes become a grid with `n` rows and `m` columns. Row `r` is one stall. Column `c` is one hour. The cell `g[r][c]` is the profit of stall `r` in hour `c`.

Kabir's father asks one question: **how much did each stall make in the whole day?** That is the sum of each row of the grid.

Write the function `rowSums(g)`. It gets the grid `g` and returns an array of `n` numbers: box `r` holds the sum of row `r`. The program around it reads the input and prints the numbers your function returns, one per line.

A row can add up to 0, or to a negative number. Print it as it is.
