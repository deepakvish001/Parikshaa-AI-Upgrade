Fit a non-decreasing map from points to fraud chance that minimises the weighted Brier score, and apply it. (Raw points such as 600 are not a chance.)

Old transfer $i$ has points $x_i$, weight $w_i$ (how many equal transfers it stands for) and $y_i$ (1 fraud, 0 honest). $g(x)$ must give equal points the same chance and **never fall** as points grow. Choose it to minimise (there is exactly one):

$$B = \frac{\sum_i w_i \, (g(x_i) - y_i)^2}{\sum_i w_i}$$

A new transfer with points $q$ gets the chance of the **largest points value in the data that is at most** $q$; below all, the smallest's.

**Write `never_falling_map(points, fraud, weight, queries)`.** All four are 1-D integer arrays, rows in any order.

**Return three things: the smallest $B$, the number of different chances in the table, and the chances for `queries`, in order.** Do not change the inputs.

A case can have 40,000 transfers with nearly as many distinct points. The surrounding program reads the cases and prints the results.
