Surveyors measured the height of `m` marks for a hill map. Row $i$ of the table `A` holds `n` numbers about mark $i$ (a 1, how far east, how far north, and so on) and `y[i]` is its height. The heights of the map come from the weights $c$ that make $\sum_i (y_i - \sum_j A_{ij} c_j)^2$ as small as possible.

A mark always looks good on a map that it helped to draw. So the office wants an honest test for every mark $i$:

1. leave mark $i$ out and find the best weights $c^{(i)}$ from the other $m - 1$ marks
2. guess the height of mark $i$ with them
3. the **left-out error** is the real height minus this guess

$$e_i = y_i - \sum_j A_{ij} \, c^{(i)}_j$$

Sometimes the other marks do not fix the weights: several lists are equally good for them. Such a mark is **alone**, and its error is `nan`.

**Write `left_out_errors(A, y)`.** `A` is an `(m, n)` float array and `y` has `m` numbers. Return the `m` left-out errors in the order of the marks, with `np.nan` for a mark that is alone. All `m` marks together always fix the weights.

There are up to 15000 marks: there is no time to go through all the other marks again for each one, and no memory for a table of `m` by `m` numbers.
