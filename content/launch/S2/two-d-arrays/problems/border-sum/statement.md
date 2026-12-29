You get a grid with `n` rows and `m` columns. Each cell holds a plot's **profit** in rupees, which can be negative. **Find the sum of all plots on the border**: every plot in the first row, the last row, the first column or the last column.

Write the function `borderSum(g)`. It gets the field `g` and returns the sum of all plots on the outer border. The program around it reads the input and prints what your function returns.

Count **each plot once**. A corner plot is on two sides, but it is still one plot. If the field has only one row, or only one column, every plot is on the border. The sum can be 0 or negative.
