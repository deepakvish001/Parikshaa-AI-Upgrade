You get a square grid with `n` rows and `n` columns. Each cell is money **gained**, and a loss is negative. The **main road** (main diagonal) passes `g[0][0]`, `g[1][1]`, ..., `g[n - 1][n - 1]`. The **other road** passes `g[0][n - 1]`, `g[1][n - 2]`, ..., `g[n - 1][0]`.

Add up each road. **Print the difference between the two sums, without its sign.**

Write the function `diagonalDifference(g)`. It gets the square grid `g` and returns that number. The program around it reads the input and prints what your function returns.

When `n` is odd, the centre block is on both roads; count it in both sums. A sum can be as big as 2.5·10^11, so it does not fit in a 32-bit `int`.
