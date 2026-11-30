Ananya is making a school project on her town. She draws the town as a square map with `n` rows and `n` columns of blocks. In each block she writes how much money its shops **gained** this year. A loss is written as a negative number.

Two straight roads cross the map from corner to corner. The **main road** goes from the top-left block to the bottom-right block: it passes `g[0][0]`, `g[1][1]`, ..., `g[n - 1][n - 1]`. The **other road** goes from the top-right block to the bottom-left block: it passes `g[0][n - 1]`, `g[1][n - 2]`, ..., `g[n - 1][0]`.

Her teacher asks: **how far apart are the two roads?** Add up the blocks on the main road. Add up the blocks on the other road. Print the difference between the two sums, without its sign.

Write the function `diagonalDifference(g)`. It gets the square grid `g` and returns that number. The program around it reads the input and prints what your function returns.

When `n` is odd, the centre block is on both roads; count it in both sums. A sum can be as big as 2.5·10^11, so it does not fit in a 32-bit `int`.
