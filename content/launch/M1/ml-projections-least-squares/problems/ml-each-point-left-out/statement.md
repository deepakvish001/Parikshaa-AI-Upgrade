For every data point, return the error of a least squares fit that was made without that point.

Row $i$ of the `(m, n)` table `A` holds `n` numbers about mark $i$ (a 1, how far east, and so on), and `y[i]` is its height. The fit takes the weights $c$ that make $\sum_i (y_i - \sum_j A_{ij} c_j)^2$ smallest.

For every mark $i$:

1. leave mark $i$ out and find the best weights $c^{(i)}$ from the other $m - 1$ marks;
2. guess the height of mark $i$ with them;
3. the **left-out error** is real height minus guess:

$$e_i = y_i - \sum_j A_{ij} \, c^{(i)}_j$$

If the other marks do not fix the weights (several lists are equally good for them), mark $i$ is **alone** and its error is `nan`.

**Write `left_out_errors(A, y)`.** `A` is an `(m, n)` float array and `y` has `m` numbers.

**Return the `m` left-out errors in the order of the marks**, with `np.nan` for a mark that is alone. All `m` marks together always fix the weights.

There are up to 15000 marks: no time to go through all the others again for each one, and no memory for an `m` by `m` table.
