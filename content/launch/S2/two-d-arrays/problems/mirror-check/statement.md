You get a distance chart for `n` towns, a square grid where `g[i][j]` is the distance in km from town `i` to town `j`. A road has the same length both ways, so a correct chart is **equal to its transpose**.

**Is the chart the same both ways?** Print `YES` if `g[i][j] == g[j][i]` for every `i` and `j`, and `NO` if even one pair differs.

Write the function `isSymmetric(g)`. It gets the square grid `g` and returns true or false. The program around it reads the input and prints `YES` or `NO`.

The numbers on the diagonal, `g[i][i]`, are compared only with themselves, so they never make the answer `NO`. A chart with only 1 town is always `YES`.
