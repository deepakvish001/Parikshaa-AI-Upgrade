Sunil works at the bus depot in Nashik. On the wall there is a **distance chart** for `n` towns. Row `i` and column `j` of the chart hold `g[i][j]`: the distance in km from town `i` to town `j`.

A road is the same length in both directions. So a correct chart has `g[i][j] == g[j][i]` for every pair of towns. In grid words, the chart must be **equal to its transpose**. A new clerk copied the chart by hand last week, and Sunil wants to check the copy.

**Is the chart the same both ways?** Print `YES` if `g[i][j] == g[j][i]` for every `i` and `j`, and `NO` if even one pair differs.

Write the function `isSymmetric(g)`. It gets the square grid `g` and returns true or false. The program around it reads the input and prints `YES` or `NO`.

The numbers on the diagonal, `g[i][i]`, are compared only with themselves, so they never make the answer `NO`. A chart with only 1 town is always `YES`.
